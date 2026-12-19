from src.config import load_optimal_config
from src.rag_pipeline import build_rag_chain
from src.vector_store import get_or_create_vector_store


def main() -> None:
    chunk_size, chunk_overlap = load_optimal_config()
    print("Affine Offshore Leave Policy Chatbot")
    print(f"Using chunk_size={chunk_size}, overlap={chunk_overlap}")
    print("Type 'exit' or 'quit' to stop.\n")

    vector_store = get_or_create_vector_store(chunk_size, chunk_overlap)
    chain, retriever = build_rag_chain(vector_store)

    while True:
        question = input("You: ").strip()
        if not question:
            continue
        if question.lower() in {"exit", "quit"}:
            print("Goodbye!")
            break

        result = chain.invoke(question)
        retrieved = retriever.invoke(question)
        print(f"\nBot: {result}\n")
        print("--- Retrieved context preview ---")
        for index, doc in enumerate(retrieved[:2], start=1):
            preview = doc.page_content.replace("\n", " ")[:200]
            print(f"{index}. {preview}...")
        print()


if __name__ == "__main__":
    main()
