from langchain_community.document_loaders import PyPDFLoader

from src.config import PDF_PATH


def load_documents():
    if not PDF_PATH.exists():
        raise FileNotFoundError(f"PDF not found: {PDF_PATH}")

    loader = PyPDFLoader(str(PDF_PATH))
    return loader.load()


def main() -> None:
    print(f"Loading PDF from: {PDF_PATH.resolve()}")
    documents = load_documents()
    print(f"\nTotal pages loaded: {len(documents)}")

    for index, document in enumerate(documents, start=1):
        print(f"\n----- PAGE {index} -----")
        print(document.page_content[:300])
        print("\nMetadata:", document.metadata)


if __name__ == "__main__":
    main()
