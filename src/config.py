import json
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = PROJECT_ROOT / "data"
RESULTS_DIR = PROJECT_ROOT / "results"
CHROMA_DIR = PROJECT_ROOT / "chroma_db"

PDF_PATH = DATA_DIR / "Offshore Leave Policy-FY_24.pdf"
OPTIMAL_CONFIG_PATH = RESULTS_DIR / "optimal_config.json"

EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
GROQ_MODEL = "llama-3.3-70b-versatile"
RETRIEVAL_K = 6

CHUNK_SIZES = [200, 500, 800]
CHUNK_OVERLAPS = [20, 50, 80]

DEFAULT_CHUNK_SIZE = 500
DEFAULT_CHUNK_OVERLAP = 50


def get_groq_api_key() -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY not found. Add it to your .env file.")
    return api_key


def collection_name(chunk_size: int, chunk_overlap: int) -> str:
    return f"leave_policy_{chunk_size}_{chunk_overlap}"


def save_optimal_config(chunk_size: int, chunk_overlap: int) -> None:
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    OPTIMAL_CONFIG_PATH.write_text(
        json.dumps(
            {"chunk_size": chunk_size, "chunk_overlap": chunk_overlap},
            indent=2,
        )
    )


def load_optimal_config() -> tuple[int, int]:
    if OPTIMAL_CONFIG_PATH.exists():
        data = json.loads(OPTIMAL_CONFIG_PATH.read_text())
        return data["chunk_size"], data["chunk_overlap"]
    return DEFAULT_CHUNK_SIZE, DEFAULT_CHUNK_OVERLAP
