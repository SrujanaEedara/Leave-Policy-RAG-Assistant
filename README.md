# Leave Policy RAG Assistant

An enterprise-oriented Retrieval-Augmented Generation (RAG) application designed to simplify HR leave policy queries through natural language interactions. Built using Python, LangChain, ChromaDB, Groq Llama 3.3 70B, FastAPI, and React.

The application retrieves relevant information from HR leave policy documents and generates context-grounded responses using Large Language Models.

## Overview

The Leave Policy RAG Assistant enables users to interact with organizational leave policies through a conversational interface.

Instead of manually searching lengthy policy documents, users can ask questions in natural language and receive relevant answers based on retrieved document content.

The system integrates document processing, semantic embeddings, vector-based retrieval, and LLM-powered response generation into a unified application.

## Key Features

### 1. Retrieval-Augmented Generation (RAG)
- PDF document ingestion using LangChain.
- Text extraction and recursive character-based chunking.
- Semantic embeddings using HuggingFace MiniLM.
- Vector storage and similarity search using ChromaDB.
- Top-K context retrieval.
- Context-grounded response generation using Groq Llama 3.3 70B.

### 2. Interactive React Dashboard

The application includes multiple workspaces:

- **Live Chatbot:** Conversational interface for HR policy queries with source context and response latency information.
- **Retrieval Optimization Matrix:** Comparison of different chunking configurations.
- **RAG Evaluation Dashboard:** Visualization of retrieval and response evaluation metrics.
- **Policy Explorer:** Searchable policy document exploration interface.

### 3. FastAPI Backend
- REST API integration between frontend and backend.
- Integration with the RAG pipeline.
- API endpoints for chatbot interactions and application functionality.
- Support for production frontend hosting.

### 4. Retrieval Optimization

Evaluated different document chunking configurations to identify an effective retrieval setup.

| Parameter | Configurations |
|---|---|
| Chunk Sizes | 200, 500, 800 |
| Chunk Overlap | 20, 50, 80 |
| Total Configurations | 9 |

Selected configuration:
- Chunk Size: 200
- Chunk Overlap: 50

## Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Frontend | React, Vite |
| Backend | FastAPI |
| RAG Framework | LangChain |
| Large Language Model | Groq Llama 3.3 70B |
| Vector Database | ChromaDB |
| Embedding Model | HuggingFace all-MiniLM-L6-v2 |
| Document Processing | PyPDFLoader |
| Text Splitting | RecursiveCharacterTextSplitter |
| API Communication | REST API |

## System Architecture

```text
             HR Leave Policy PDF
                     |
                     v
              PDF Document Loader
                     |
                     v
          Recursive Character Splitter
                     |
                     v
           HuggingFace Embeddings
              (MiniLM-L6-v2)
                     |
                     v
                ChromaDB
               Vector Store
                     |
                     v
              Top-K Retrieval
                     |
                     v
             Relevant Context
                     |
                     v
              Groq Llama 3.3
                     |
                     v
             Generated Response
                     |
                     v
              React Dashboard
```

## RAG Evaluation

The project includes an evaluation dashboard with the following documented results:

| Evaluation Metric | Score |
|---|---:|
| Context Precision | 79.7% |
| Context Recall | 92.4% |
| Faithfulness | 75.0% |
| Answer Relevancy | 88.5% |

### Retrieval Benchmark Results

| Metric | Result |
|---|---:|
| Context Relevance | 69.72% |
| Retrieval Quality | 87.41% |
| Response Accuracy | 66.54% |
| Average Response Latency | 0.697 seconds |

*These figures represent the benchmark results documented for the project.*

## Project Structure

```text
Leave-Policy-RAG-Assistant/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── src/
│   ├── config.py
│   ├── load_pdf.py
│   ├── chunking.py
│   ├── embeddings.py
│   ├── vector_store.py
│   ├── rag_pipeline.py
│   ├── eval_questions.py
│   ├── scoring.py
│   ├── optimize_retrieval.py
│   ├── evaluate_rag.py
│   └── chatbot.py
│
├── data/
├── evaluation/
├── app.py
├── server.py
├── requirements.txt
└── README.md
```

*Refer to the repository for the complete directory structure.*

## Installation and Setup

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/SrujanaEedara/Leave-Policy-RAG-Assistant.git

cd Leave-Policy-RAG-Assistant
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder with your actual API key.

Never upload API keys or credentials to GitHub.

### 5. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

## Running the Application

### Development Mode

Start the FastAPI backend:

```bash
python server.py
```

Start the React frontend in another terminal:

```bash
cd frontend
npm run dev -- --port 3000
```

Open the application:

`http://localhost:3000`

### Production Mode

Build the frontend:

```bash
cd frontend
npm run build
cd ..
```

Start the backend:

```bash
python server.py
```

Open:

`http://localhost:8000`

## Additional Commands

| Operation | Command |
|---|---|
| Run CLI Chatbot | `python app.py` |
| Run Retrieval Optimization | `python -m src.optimize_retrieval` |
| Run RAG Evaluation | `python -m src.evaluate_rag` |
| Build Frontend | `cd frontend && npm run build` |
| Start Backend | `python server.py` |

## Future Enhancements

- Support for multiple HR policy documents.
- Improved retrieval and reranking strategies.
- Conversation history and session management.
- Role-based access control.
- Expanded evaluation datasets.
- Cloud deployment and containerization.

## Acknowledgements

Developed as part of an internship project at Affine, exploring the application of Generative AI and Retrieval-Augmented Generation for enterprise HR policy assistance.

---

**Project Name:** Leave Policy RAG Assistant  
**Domain:** Generative AI | Natural Language Processing | Retrieval-Augmented Generation  
**Primary Language:** Python
