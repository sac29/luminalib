# LuminaLib — System Architecture & Design Choices

LuminaLib is an intelligent, content-aware library management system designed to manage book assets, synthesize reader sentiment using a local LLM, and provide machine learning-driven recommendations.

---

## 🏗️ Backend Design & Implementation

### Clean Architecture
The backend follows **Clean Architecture** principles using **Dependency Injection (DI)** and **Interface-Driven Development**. This allows for easy swapping of critical providers (e.g., swapping Local Storage for AWS S3, or Ollama for OpenAI) by changing a single configuration line.

- **FastAPI**: Used for its modern, high-performance, asynchronous features.
- **SQLAlchemy (Async)**: For non-blocking database interactions with PostgreSQL.
- **Celery + Redis**: Handles the "Async" aspect of LLM intensive tasks.

### Intelligence Layer (GenAI & ML)
- **Async LLM Generation**: Upon book ingestion, the system triggers a background Celery task. This task interacts with a local **Ollama** service (running Llama 3) to process the content and update the `ai_summary` field asynchronously.
- **Review Analysis**: When a user submits a review, it triggers another background task that polls existing reviews and generates a "rolling consensus" or sentiment summary for the book.
- **Recommendation Engine**: Implements a hybrid filtering strategy. It uses the `UserPreference` schema (storing preferred genres and interaction history) and cross-references it with available library metadata to suggest books the user hasn't yet borrowed.

### User Preferences Schema
We chose a **JSONB-based approach** in PostgreSQL for the `UserPreference` table:
- **`preferred_genres`**: A flexible list of genre strings derived from user interactions.
- **`interaction_history`**: A mapped object of book IDs and engagement scores (borrows, returns, high ratings).
- **Rationale**: This allows for rapid schema evolution without migration overhead as the recommendation algorithm becomes more complex.

---

## 🎨 Frontend Application (React/Next.js)

### Design Choices
- **Framework**: **Next.js 16 (App Router)** was chosen for its first-class **Server-Side Rendering (SSR)** support, which ensures fast initial loads and superb SEO—critical for a public-facing library.
- **State Management**: 
  - **React Query (@tanstack/react-query)**: Used for all server-state management. It handles caching, polling (for AI insights), and optimistic UI updates (for borrowing/returning) out of the box.
  - **React Context**: Used for global UI state and authentication persistence.
- **Styling**: **Tailwind CSS v4** with a consistent, design-token-driven approach. We chose a **"Premium Library" aesthetic**—using deep indigo and zinc palettes, glassmorphism effects, and smooth transitions.

### Abstracted Network Layer
We strictly avoided direct `fetch` calls in components. Instead, we implemented:
1. **`apiClient`**: A centralized Axios instance with preconfigured interceptors for JWT injection and 401 handling.
2. **Service Layer**: Discrete modules (`booksService`, `authService`, etc.) that handle type-safe API requests.
3. **Hook Layer**: Custom hooks wrapping React Query to provide clean data access to components.

### Reliability & Testing
- **Error Boundaries**: Implemented to catch and display graceful fallbacks for unexpected rendering errors.
- **Unit Testing**: Critical components (`StarRating`, `LoginForm`, `BookCard`) are unit tested using **Jest** and **React Testing Library** to ensure core logic remains stable.

---

## 🐳 Deployment & Infrastructure

The entire ecosystem is containerized for **One-Command Start**:
1. **API Service**: uvicorn-based FastAPI app.
2. **React Frontend**: Next.js development server.
3. **PostgreSQL**: Primary data persistence.
4. **Redis**: Task broker for Celery.
5. **Ollama**: Local LLM runner.
6. **Celery Worker**: Asynchronous task processor.
