from langchain_chroma import Chroma

from src.chunking import split_documents
from src.config import (
    CHROMA_DIR,
    DEFAULT_CHUNK_OVERLAP,
    DEFAULT_CHUNK_SIZE,
    collection_name,
)
from src.embeddings import get_embedding_model
from src.load_pdf import load_documents


def build_vector_store(
    chunk_size: int = DEFAULT_CHUNK_SIZE,
    chunk_overlap: int = DEFAULT_CHUNK_OVERLAP,
    documents=None,
):
    if documents is None:
        documents = load_documents()

    chunks = split_documents(documents, chunk_size, chunk_overlap)
    embedding_model = get_embedding_model()

    CHROMA_DIR.mkdir(parents=True, exist_ok=True)
    return Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory=str(CHROMA_DIR),
        collection_name=collection_name(chunk_size, chunk_overlap),
    )


def load_vector_store(chunk_size: int, chunk_overlap: int) -> Chroma:
    embedding_model = get_embedding_model()
    CHROMA_DIR.mkdir(parents=True, exist_ok=True)
    return Chroma(
        persist_directory=str(CHROMA_DIR),
        embedding_function=embedding_model,
        collection_name=collection_name(chunk_size, chunk_overlap),
    )


def get_or_create_vector_store(
    chunk_size: int = DEFAULT_CHUNK_SIZE,
    chunk_overlap: int = DEFAULT_CHUNK_OVERLAP,
    documents=None,
) -> Chroma:
    name = collection_name(chunk_size, chunk_overlap)
    embedding_model = get_embedding_model()
    CHROMA_DIR.mkdir(parents=True, exist_ok=True)

    client = Chroma(
        persist_directory=str(CHROMA_DIR),
        embedding_function=embedding_model,
        collection_name=name,
    )
    if client._collection.count() > 0:
        return client

    return build_vector_store(chunk_size, chunk_overlap, documents)


def main() -> None:
    vector_store = build_vector_store()
    print("\nVector store created successfully!")
    print(f"Documents stored: {vector_store._collection.count()}")


if __name__ == "__main__":
    main()
