# LuminaLib — The Intelligent Library System

LuminaLib is an end-to-end library management platform that uses Generative AI (Llama 3 via Ollama) to analyze, summarize, and synthesize user feedback on books. 

It is built with a strictly modular, production-grade architecture using **FastAPI**, **Next.js**, **PostgreSQL**, and **Docker**.

---

## ⚡ Quick Start

### One-Command Start
Run the following command in the root directory to spin up all 6 services (API, Web, DB, Redis, Worker, LLM):

```bash
docker compose up --build
```

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Ollama**: [http://localhost:11434](http://localhost:11434)

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local frontend development)
- Python 3.10+ (for local backend development)

---

## 🌟 Key Features

- **Auth & User Management**: JWT-based stateless authentication with secure password hashing.
- **True Book Ingestion**: Seamless PDF/TXT uploads with automated AI processing.
- **The Intelligence Layer**:
  - **AI Summarization**: Automatic content processing via local LLMs.
  - **Sentiment Consensus**: AI-aggregated reader feedback analysis.
  - **ML Recommendations**: Smart book suggestions based on user taste.
- **Premium Frontend**: A performant, SSR-driven React application with a bespoke design system.

---

## 📂 Project Structure

```bash
├── backend/            # FastAPI source code
│   ├── app/            # Application logic (Clean Architecture)
│   ├── alembic/        # Database migrations
│   └── Dockerfile      # Backend container spec
├── frontend/           # Next.js 16 source code
│   ├── src/            # Components, hooks, services, app
│   └── tsconfig.json   # TypeScript configuration
├── storage/            # Local volume for physical book assets
├── docker-compose.yml  # Orchestration file
└── ARCHITECTURE.md     # Deep dive into design choices
```

---

## 🧪 Testing

To run the frontend unit tests:
```bash
cd frontend
npm test
```

---

## 📄 Documentation

For detailed information on the design choices, service layers, and the intelligence engine, please refer to:
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [Walkthrough (Artifact)](./walkthrough.md)
