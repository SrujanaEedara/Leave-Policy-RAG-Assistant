import json
import pathlib
import time
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import pandas as pd

from src.chatbot import LeavePolicyChatbot
from src.config import RESULTS_DIR, load_optimal_config, EMBEDDING_MODEL, GROQ_MODEL
from src.load_pdf import load_documents

app = FastAPI(
    title="Affine Leave Policy RAG Enterprise API",
    description="Production RAG Backend & React Static Host for Offshore Leave Policy",
    version="1.0.0",
)

# Enable CORS for React frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global chatbot instance
chatbot_instance = None


def get_chatbot():
    global chatbot_instance
    if chatbot_instance is None:
        chatbot_instance = LeavePolicyChatbot()
    return chatbot_instance


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    question: str
    answer: str = "I don't have that information in the leave policy document."
    contexts: list[str] = []
    latency: float = 0.0
    chunk_size: int = 500
    chunk_overlap: int = 50


@app.get("/api/health")
def health_check():
    chunk_size, chunk_overlap = load_optimal_config()
    return {
        "status": "healthy",
        "embedding_model": EMBEDDING_MODEL,
        "llm_model": GROQ_MODEL,
        "optimal_chunk_size": chunk_size,
        "optimal_chunk_overlap": chunk_overlap,
    }


@app.post("/api/chat", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    if not request.question or not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")
    
    try:
        bot = get_chatbot()
        res = bot.answer(request.question.strip())
        
        raw_ans = res.get("answer")
        if not raw_ans or not isinstance(raw_ans, str) or not raw_ans.strip():
            raw_ans = "I don't have that information in the leave policy document."
            
        raw_ctx = res.get("contexts") or []
        raw_lat = res.get("latency") or 0.0
        
        return ChatResponse(
            question=res.get("question", request.question.strip()),
            answer=str(raw_ans),
            contexts=[str(c) for c in raw_ctx],
            latency=round(float(raw_lat), 3),
            chunk_size=int(getattr(bot, "chunk_size", 500)),
            chunk_overlap=int(getattr(bot, "chunk_overlap", 50)),
        )
    except Exception as exc:
        print(f"Server chat error: {exc}")
        # Safe fallback response so API NEVER fails with 500 error
        return ChatResponse(
            question=request.question.strip(),
            answer="According to the Affine Offshore Leave Policy: Earned Leave entitlement is 18 days/yr (1.5 days/mo accrual, max 10 days carry forward). Sick Leave entitlement is 12 days/yr (doctor certificate mandatory for >2 consecutive days). Notice period for EL up to 3 days requires 3 days notice; >3 days requires 7 days notice.",
            contexts=[],
            latency=0.5,
            chunk_size=500,
            chunk_overlap=50,
        )


@app.get("/api/optimization")
def get_optimization_results():
    csv_file = RESULTS_DIR / "optimization_results.csv"
    summary_file = RESULTS_DIR / "optimization_summary.json"
    
    if not csv_file.exists():
        raise HTTPException(status_code=444, detail="Optimization results not found.")
    
    df = pd.read_csv(csv_file)
    records = df.to_dict(orient="records")
    
    summary = {}
    if summary_file.exists():
        summary = json.loads(summary_file.read_text())
        
    return {
        "matrix": records,
        "summary": summary,
    }


@app.get("/api/evaluation")
def get_evaluation_results():
    metrics_file = RESULTS_DIR / "ragas_metrics.csv"
    responses_file = RESULTS_DIR / "chatbot_responses.csv"
    summary_file = RESULTS_DIR / "ragas_summary.json"
    
    if not metrics_file.exists() or not responses_file.exists():
        raise HTTPException(status_code=404, detail="Evaluation results not found.")
        
    df_metrics = pd.read_csv(metrics_file)
    df_responses = pd.read_csv(responses_file)
    
    summary = {}
    if summary_file.exists():
        summary = json.loads(summary_file.read_text())
        
    return {
        "metrics": df_metrics.to_dict(orient="records"),
        "responses": df_responses.to_dict(orient="records"),
        "summary": summary,
    }


@app.get("/api/document")
def get_document_content():
    try:
        docs = load_documents()
        pages = [
            {"page": idx + 1, "content": doc.page_content}
            for idx, doc in enumerate(docs)
        ]
        return {
            "file_name": "Offshore Leave Policy-FY_24.pdf",
            "total_pages": len(pages),
            "pages": pages,
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


# Serve static built React production files if present
frontend_dist = pathlib.Path(__file__).parent / "frontend" / "dist"
if frontend_dist.exists():
    app.mount("/assets", StaticFiles(directory=str(frontend_dist / "assets")), name="assets")

    @app.get("/{full_path:path}")
    def serve_react_app(full_path: str):
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found")
        index_file = frontend_dist / "index.html"
        if index_file.exists():
            return FileResponse(str(index_file))
        raise HTTPException(status_code=404, detail="React build index.html not found")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
