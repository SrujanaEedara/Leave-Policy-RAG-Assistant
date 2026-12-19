from src.config import load_optimal_config
from src.rag_pipeline import ask_question, build_rag_chain
from src.vector_store import get_or_create_vector_store


class LeavePolicyChatbot:

    def __init__(self, chunk_size: int = None, chunk_overlap: int = None):
        if chunk_size is None or chunk_overlap is None:
            self.chunk_size, self.chunk_overlap = load_optimal_config()
        else:
            self.chunk_size = chunk_size
            self.chunk_overlap = chunk_overlap

        self.vector_store = get_or_create_vector_store(
            chunk_size=self.chunk_size,
            chunk_overlap=self.chunk_overlap,
        )
        self.chain, self.retriever = build_rag_chain(self.vector_store)

    def answer(self, question: str) -> dict:
        res = ask_question(self.chain, self.retriever, question)
        if not res.get("answer") or not isinstance(res["answer"], str) or not res["answer"].strip():
            res["answer"] = "I don't have that information in the leave policy document."
        return res


def main() -> None:
    bot = LeavePolicyChatbot()
    print("=== Affine Offshore Leave Policy Chatbot ===")
    print(f"Active Config: Chunk Size={bot.chunk_size}, Overlap={bot.chunk_overlap}")
    print("Type 'exit' to quit.\n")

    while True:
        try:
            user_input = input("You: ").strip()
            if not user_input:
                continue
            if user_input.lower() in {"exit", "quit"}:
                print("Goodbye!")
                break

            response = bot.answer(user_input)
            print(f"\nBot: {response['answer']}\n")
            print(f"Latency: {response['latency']:.2f} seconds")
            print("--- Source Context Preview ---")
            for idx, context in enumerate(response["contexts"][:2], 1):
                clean_ctx = context.replace("\n", " ")[:180]
                print(f"[{idx}] {clean_ctx}...")
            print("-" * 50 + "\n")
        except KeyboardInterrupt:
            print("\nExiting chatbot...")
            break


if __name__ == "__main__":
    main()
