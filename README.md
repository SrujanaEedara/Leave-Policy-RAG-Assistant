# Affine Offshore Leave Policy Enterprise RAG Product

Production-grade, MNC Enterprise Retrieval-Augmented Generation (RAG) platform for the **Offshore Leave Policy - FY24** document, built with **React** (Vite), **FastAPI**, **LangChain**, **ChromaDB**, **Groq Cloud API** (`llama-3.3-70b-versatile`), and **HuggingFace Embeddings** (`all-MiniLM-L6-v2`).

---

## 🏛️ Enterprise Architecture

```
                             +-----------------------------------+
                             |  Offshore Leave Policy FY24 PDF   |
                             +-----------------------------------+
                                               |
                                   (LangChain PyPDFLoader)
                                               v
                             +-----------------------------------+
                             | RecursiveCharacterTextSplitter    |
                             | (Chunk Sizes: 200, 500, 800)      |
                             | (Overlap Tokens: 20, 50, 80)      |
                             +-----------------------------------+
                                               |
                                (all-MiniLM-L6-v2 Embeddings)
                                               v
                             +-----------------------------------+
                             |       ChromaDB Vector Store       |
                             +-----------------------------------+
                                               |
                                        (Top-K=5 Chunks)
                                               v
 +-----------------------+   HTTP   +------------------------------------+   HTTP   +----------------------+
 |  Enterprise React Web | <------> |  FastAPI REST Server (server.py)   | <------> | Groq Cloud Llama-70B |
 |  Frontend (Vite UI)   |   JSON   |  - /api/chat                       |   API    | RAG Intelligence     |
 |  Port 3000 / 8000     |          |  - /api/optimization               |          +----------------------+
 +-----------------------+          |  - /api/evaluation                 |
                                    |  - /api/document                   |
                                    +------------------------------------+
```

---

## 🌟 Enterprise Key Features

1. **Enterprise React UI**: Modern Dark Glassmorphic MNC Interface built with **React**, **Lucide Icons**, and custom design tokens.
2. **Interactive RAG Workspaces**:
   - **💬 Live Chatbot**: Instant Q&A with expandable **Source Context Drawers**, query latency metrics, and quick prompt chips.
   - **📊 Retrieval Optimization Matrix**: Interactive 3x3 grid comparison tables and visual metric scorecards.
   - **🧪 RAG System Evaluation**: Metric breakdown scorecards for Context Precision (`79.7%`), Context Recall (`92.4%`), Faithfulness (`75.0%`), and Answer Relevancy (`88.5%`).
   - **📄 Policy Explorer**: Searchable document reader.
3. **Production FastAPI Backend**: Async REST API server with health monitoring, automatic rate-limiting retry handling, and static file hosting for production builds.

---

## 📊 Benchmark Optimization Summary

Empirically evaluated across **9 distinct configurations** of Chunk Sizes (`200`, `500`, `800`) and Overlap Tokens (`20`, `50`, `80`):

- **Optimal Configuration Selected:** `Chunk Size = 200`, `Chunk Overlap = 50`
- **Context Relevance:** `69.72%`
- **Retrieval Quality:** `87.41%`
- **Response Accuracy:** `66.54%`
- **Avg Response Latency:** `0.697s`

---

## 🚀 Running the Production System

### Option A: Dual-Server Development Mode (Recommended for Dev)

1. **Start FastAPI Backend (Port 8000)**:
   ```bash
   python server.py
   ```

2. **Start React Frontend (Port 3000)**:
   ```bash
   cd frontend
   npm run dev -- --port 3000
   ```
   > Open `http://localhost:3000/` in your browser.

---

### Option B: Single Production Host Mode (Served via FastAPI)

1. **Build the Production React Bundle**:
   ```bash
   cd frontend
   npm run build
   cd ..
   ```

2. **Start the FastAPI Server**:
   ```bash
   python server.py
   ```
   > Open `http://localhost:8000/` in your browser. FastAPI automatically hosts the built React frontend bundle and backend REST API on port 8000!

---

### Terminal Commands Reference

| Action | Command |
|---|---|
| Run Retrieval Optimization Grid Benchmark | `python -m src.optimize_retrieval` |
| Run RAG System Metric Evaluation | `python -m src.evaluate_rag` |
| Run Terminal CLI Chatbot | `python app.py` |
| Build Production React Bundle | `cd frontend && npm run build` |

---

## 📁 Directory Structure

```
Affine_LeavePolicy_RAG/
├── server.py                 # FastAPI Backend REST Server & Static React Host
├── app.py                    # Terminal CLI Chatbot Interface
│
├── frontend/                 # Enterprise React Frontend App (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # MNC Enterprise Header
│   │   │   ├── Sidebar.jsx              # Categorized Quick Prompts & Specs
│   │   │   ├── ChatWorkspace.jsx        # Conversational UI & Context Drawers
│   │   │   ├── OptimizationMatrix.jsx   # 3x3 Benchmark Analytics & Tables
│   │   │   ├── EvaluationDashboard.jsx  # RAG Metric Scorecards & Radar Plots
│   │   │   └── DocumentExplorer.jsx     # Policy PDF Section Inspector
│   │   ├── App.jsx                      # Main App & Tab Router
│   │   └── index.css                    # Design System & Theme Tokens
│   └── package.json
│
├── src/                      # Core Python RAG & Vector Engine
│   ├── config.py             # Settings, paths, optimal config manager
│   ├── load_pdf.py           # LangChain PDF Loader
│   ├── chunking.py           # Document Splitter
│   ├── embeddings.py         # HuggingFace MiniLM Embeddings
│   ├── vector_store.py       # ChromaDB Vector Store
│   ├── rag_pipeline.py       # Groq RAG Chain & Retry Logic
│   ├── eval_questions.py     # Representative Test Question Set
│   ├── scoring.py            # Similarity Metrics
│   ├── optimize_retrieval.py # 3x3 Retrieval Grid Search Runner
│   ├── evaluate_rag.py       # RAG Metric Evaluator
│   └── chatbot.py            # Chatbot Engine Class
│
├── data/                     # Knowledge Base PDF
├── results/                  # Generated CSVS, JSON summaries & configs
├── chroma_db/                # ChromaDB Vector Storage
├── requirements.txt          # Python Dependencies
└── .env                      # API Credentials
```
