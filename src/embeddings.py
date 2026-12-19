from langchain_huggingface import HuggingFaceEmbeddings

from src.config import EMBEDDING_MODEL

_embedding_model = None


def get_embedding_model() -> HuggingFaceEmbeddings:
    global _embedding_model
    if _embedding_model is None:
        _embedding_model = HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL)
    return _embedding_model


def main() -> None:
    from src.chunking import split_documents
    from src.config import DEFAULT_CHUNK_OVERLAP, DEFAULT_CHUNK_SIZE
    from src.load_pdf import load_documents

    documents = load_documents()
    chunks = split_documents(
        documents,
        chunk_size=DEFAULT_CHUNK_SIZE,
        chunk_overlap=DEFAULT_CHUNK_OVERLAP,
    )
    embedding_model = get_embedding_model()
    embeddings = embedding_model.embed_documents(
        [chunk.page_content for chunk in chunks]
    )

    print(f"Total chunks: {len(chunks)}")
    print(f"Total embeddings created: {len(embeddings)}")
    print(f"Embedding dimension: {len(embeddings[0])}")
    print("\nFirst 10 values of the first embedding:")
    print(embeddings[0][:10])


if __name__ == "__main__":
    main()
