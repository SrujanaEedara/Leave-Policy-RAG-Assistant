import json
import time
from itertools import product

import pandas as pd

from src.config import (
    CHUNK_OVERLAPS,
    CHUNK_SIZES,
    RESULTS_DIR,
    save_optimal_config,
)
from src.embeddings import get_embedding_model
from src.eval_questions import EVAL_QUESTIONS
from src.load_pdf import load_documents
from src.rag_pipeline import ask_question, build_rag_chain
from src.scoring import (
    context_keyword_recall,
    context_question_relevance,
    embedding_context_relevance,
    embedding_similarity,
    keyword_overlap_score,
)
from src.vector_store import build_vector_store


def evaluate_configuration(chunk_size: int, chunk_overlap: int, documents) -> dict:
    vector_store = build_vector_store(chunk_size, chunk_overlap, documents)
    chain, retriever = build_rag_chain(vector_store)
    embedding_model = get_embedding_model()

    accuracy_scores = []
    context_relevance_scores = []
    retrieval_quality_scores = []
    latency_scores = []

    for item in EVAL_QUESTIONS:
        result = ask_question(chain, retriever, item["question"])
        time.sleep(0.5)
        acc_token = keyword_overlap_score(result["answer"], item["ground_truth"])
        acc_emb = embedding_similarity(
            embedding_model, result["answer"], item["ground_truth"]
        )
        accuracy_scores.append((acc_token + acc_emb) / 2)
        context_relevance_scores.append(
            (
                context_question_relevance(result["contexts"], item["question"])
                + embedding_context_relevance(
                    embedding_model,
                    item["question"],
                    result["contexts"],
                )
            )
            / 2
        )
        retrieval_quality_scores.append(
            context_keyword_recall(result["contexts"], item["ground_truth"])
        )
        latency_scores.append(result["latency"])

    return {
        "chunk_size": chunk_size,
        "chunk_overlap": chunk_overlap,
        "response_accuracy": round(sum(accuracy_scores) / len(accuracy_scores), 4),
        "context_relevance": round(
            sum(context_relevance_scores) / len(context_relevance_scores), 4
        ),
        "retrieval_quality": round(
            sum(retrieval_quality_scores) / len(retrieval_quality_scores), 4
        ),
        "avg_latency_sec": round(sum(latency_scores) / len(latency_scores), 4),
    }


def print_table(results_df: pd.DataFrame, chunk_size: int) -> None:
    subset = results_df[results_df["chunk_size"] == chunk_size]
    print(f"\nChunk Size = {chunk_size}")
    print(
        subset[
            [
                "chunk_overlap",
                "response_accuracy",
                "context_relevance",
                "retrieval_quality",
                "avg_latency_sec",
            ]
        ].to_string(index=False)
    )


def main() -> None:
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    documents = load_documents()
    results = []

    print("Running retrieval optimization across chunk sizes and overlaps...")
    for chunk_size, chunk_overlap in product(CHUNK_SIZES, CHUNK_OVERLAPS):
        print(f"\nEvaluating chunk_size={chunk_size}, overlap={chunk_overlap}")
        results.append(evaluate_configuration(chunk_size, chunk_overlap, documents))

    results_df = pd.DataFrame(results)

    print("\n" + "=" * 80)
    print("RETRIEVAL OPTIMIZATION RESULTS")
    print("=" * 80)
    for chunk_size in CHUNK_SIZES:
        print_table(results_df, chunk_size)

    print("\n" + "=" * 80)
    print("FULL COMPARISON TABLE")
    print("=" * 80)
    print(results_df.to_string(index=False))

    composite_score = (
        results_df["response_accuracy"] * 0.35
        + results_df["context_relevance"] * 0.25
        + results_df["retrieval_quality"] * 0.30
        - results_df["avg_latency_sec"] * 0.10
    )
    results_df["composite_score"] = composite_score.round(4)
    best = results_df.sort_values("composite_score", ascending=False).iloc[0]

    print("\n" + "=" * 80)
    print("OPTIMAL CONFIGURATION")
    print("=" * 80)
    print(
        f"chunk_size={int(best['chunk_size'])}, "
        f"chunk_overlap={int(best['chunk_overlap'])}"
    )
    print(f"response_accuracy={best['response_accuracy']}")
    print(f"context_relevance={best['context_relevance']}")
    print(f"retrieval_quality={best['retrieval_quality']}")
    print(f"avg_latency_sec={best['avg_latency_sec']}")
    print(f"composite_score={best['composite_score']}")

    results_df.to_csv(RESULTS_DIR / "optimization_results.csv", index=False)
    save_optimal_config(int(best["chunk_size"]), int(best["chunk_overlap"]))
    (RESULTS_DIR / "optimization_summary.json").write_text(
        json.dumps(
            {
                "optimal_chunk_size": int(best["chunk_size"]),
                "optimal_chunk_overlap": int(best["chunk_overlap"]),
                "metrics": {
                    "response_accuracy": float(best["response_accuracy"]),
                    "context_relevance": float(best["context_relevance"]),
                    "retrieval_quality": float(best["retrieval_quality"]),
                    "avg_latency_sec": float(best["avg_latency_sec"]),
                    "composite_score": float(best["composite_score"]),
                },
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
