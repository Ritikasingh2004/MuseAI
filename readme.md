# Muse AI — Production AI SaaS Platform

A modern, full-stack AI SaaS platform built with **React 19**, **Node.js**, **Express 5**, **Neon PostgreSQL**, **Redis (BullMQ)**, and **Clerk Authentication**.

Muse AI brings multiple AI-powered productivity tools into one unified workspace, helping users improve resumes, prepare for interviews, optimize LinkedIn profiles, generate professional outreach, and manage their career journey.

The platform combines a responsive React frontend, modular backend APIs, asynchronous AI processing, real-time communication, and cloud infrastructure to deliver a scalable AI-powered experience.

The frontend has recently been redesigned with a clean, professional **light UI**, featuring white surfaces, soft grey backgrounds, muted blue accents, subtle shadows, and consistent typography.

---

## ✨ Key Features

- **AI Resume Review:** Analyze resumes and receive structured feedback to improve content and presentation.
- **AI Resume Tailoring:** Adapt resumes to better match specific job descriptions.
- **LinkedIn Profile Optimizer:** Improve LinkedIn profiles with AI-generated suggestions.
- **AI Interview Coach:** Practice interview preparation with AI-powered guidance.
- **Recruiter Outreach:** Generate professional recruiter messages and outreach content.
- **Career Score:** Evaluate career readiness and identify areas for improvement.
- **Job Tracker:** Organize and track job applications.
- **AI Email Writer:** Generate professional emails with AI assistance.
- **User Authentication:** Secure sign-in and account management through Clerk.
- **Real-Time Communication:** Socket.io integration for real-time application updates.

---

## 🎨 UI Design & User Experience

Muse AI uses a clean, minimal and professional visual language designed to keep the workspace intuitive and distraction-free.

### Design System

| Element | Design |
| :--- | :--- |
| **Theme** | Light |
| **Primary Color** | Muted Blue |
| **Background** | Soft Off-White |
| **Cards** | White |
| **Borders** | Subtle Light Grey |
| **Typography** | Bricolage Grotesque and Instrument Serif |
| **UI Style** | Minimal, Modern and Professional |
| **Interactions** | Smooth transitions and subtle hover effects |

### Recent Frontend Redesign

- Replaced the previous dark terracotta theme with a clean light theme.
- Introduced a blue-based primary and accent color palette.
- Updated global CSS design tokens for consistent styling.
- Redesigned Clerk authentication appearance to match the new interface.
- Updated notification styling with light surfaces and subtle shadows.
- Replaced the previous star-field atmospheric background with soft blue gradients and a subtle grid.
- Preserved existing application routes and functionality during the visual redesign.

---

## 📐 Production Architecture & Traffic Flow

The platform follows a decoupled frontend-backend architecture. The frontend communicates with backend APIs, while Redis and BullMQ support asynchronous AI processing.

```text
                 [ USER CLIENT ]
                        |
             HTTPS (Port 443)
                        |
             [ Muse AI Frontend ]
                 React 19
                 Vercel
                        |
                 Axios / Fetch
                        |
                        ▼
              [ Backend API ]
              Node.js / Express 5
                        |
          ┌─────────────┼─────────────┐
          |             |             |
          ▼             ▼             ▼
   [ Clerk Auth ] [ PostgreSQL ] [ Redis Queue ]
                  [ Neon DB ]    [ BullMQ ]
                                      |
                                      ▼
                             [ Background Workers ]
                                      |
                         ┌────────────┼────────────┐
                         |            |            |
                         ▼            ▼            ▼
                    [ Gemini ]  [ OpenRouter ] [ ClipDrop ]
                         |
                         ▼
                 [ AI Processing ]
                         |
                         ▼
                 [ Generated Result ]
                         |
                         ▼
                 [ Socket.io Updates ]
                         |
                         ▼
                 [ Frontend Workspace ]
```

### Infrastructure Overview

The original deployment architecture uses:

- Vercel for frontend hosting.
- Cloudflare Zero-Trust Tunnel for backend ingress.
- Oracle Cloud Infrastructure for backend hosting.
- K3s Kubernetes for container orchestration.
- Redis for background job management.
- Neon PostgreSQL for persistent data storage.
- Prometheus and Grafana for monitoring and observability.

---

## 🛠️ Tech Stack & Architecture

### Frontend

- **React 19** — Component-based UI development.
- **Vite** — Fast development server and build tooling.
- **Tailwind CSS 4** — Utility-first styling and design tokens.
- **React Router 7** — Client-side routing.
- **Clerk React** — Authentication and user management.
- **Axios** — API communication.
- **Socket.io Client** — Real-time communication.
- **Framer Motion / GSAP** — UI animations and interactions.
- **Lucide Icons** — Interface icons.

### Backend

- **Node.js** — JavaScript runtime.
- **Express 5** — Backend API framework.
- **Socket.io** — Real-time communication.
- **BullMQ** — Asynchronous background job processing.
- **Redis** — Queue management and caching.
- **Neon PostgreSQL** — Serverless relational database.
- **Cloudinary** — Media storage and management.
- **Undici** — HTTP client and connection management.

### AI Integrations

- Google Gemini API
- OpenRouter
- ClipDrop API

### DevOps & Cloud

- Docker
- K3s Kubernetes
- GitHub Actions
- Oracle Cloud Infrastructure
- Cloudflare Zero-Trust Tunnels
- Vercel

### Monitoring

- Prometheus
- Grafana
- Alertmanager
- Node Exporter
- Kube-State-Metrics

---

## 🧠 Architectural Decisions

### 1. Why React and Vite?

- **Component Reusability:** Individual UI components can be reused across different pages and tools.
- **Fast Development:** Vite provides fast startup and hot module replacement.
- **Maintainability:** A modular component structure makes the frontend easier to extend.
- **Performance:** Production builds are optimized for deployment.

### 2. Why Clerk Authentication?

- Provides secure authentication workflows.
- Supports user sign-in and account management.
- Reduces the need to implement authentication infrastructure from scratch.
- Integrates directly with the React application.

### 3. Why Redis and BullMQ?

- AI operations can take several seconds to complete.
- Background queues separate long-running processing from immediate API requests.
- Redis provides fast queue operations and caching.
- BullMQ supports retries and asynchronous job execution.

### 4. Why Neon PostgreSQL?

- Provides a managed PostgreSQL database.
- Supports relational data and structured queries.
- Offers serverless database infrastructure.
- Reduces database administration overhead.

### 5. Why Socket.io?

- Enables real-time communication between the frontend and backend.
- Supports event-based updates.
- Helps deliver asynchronous processing results to connected clients.

---

## 📁 Project Structure

```text
MuseAI/
│
├── client_3/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── AnimatedBackground.jsx
│   │   │   ├── FloatingNav.jsx
│   │   │   └── ...
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── WriteEmail.jsx
│   │   │   ├── ReviewResume.jsx
│   │   │   ├── ResumeTailor.jsx
│   │   │   ├── LinkedinOptimizer.jsx
│   │   │   ├── InterviewCoach.jsx
│   │   │   ├── RecruiterOutreach.jsx
│   │   │   ├── CareerScore.jsx
│   │   │   └── JobTracker.jsx
│   │   │
│   │   ├── lib/
│   │   │   ├── clerkAppearance.js
│   │   │   ├── socket.js
│   │   │   └── utils.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── scripts/
│   ├── workers/
│   └── dockerfile
│
├── K8s/
├── .github/
│   └── workflows/
│
└── README.md
```

---

## 🚀 Getting Started & Local Development

### 1. Prerequisites

Make sure you have the following installed:

- Node.js 20+
- npm
- Git
- Docker (if running containerized services)
- Redis (local or cloud)
- PostgreSQL (Neon or local)

### 2. Clone the Repository

```bash
git clone https://github.com/Ritikasingh2004/MuseAI.git
cd MuseAI
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd client_3
npm install
```

Create a `.env` file inside `client_3`:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASE_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

The frontend will generally be available at:

```text
http://localhost:5173
```

### 4. Backend Setup

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=3000

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

DATABASE_URL=your_database_url
REDIS_URL=your_redis_url

GEMINI_API_KEY=your_gemini_key
OPENROUTER_API_KEY=your_openrouter_key
CLIPDROP_API_KEY=your_clipdrop_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

FRONTEND_ORIGIN=http://localhost:5173
```

Start the backend using the development script configured in your server's `package.json`:

```bash
npm run dev
```

**Note:** Environment variables are examples. Configure them according to the actual services and integrations enabled in your deployment. Never commit real API keys, database credentials or secret tokens.

---

## ☸️ Deployment & Infrastructure

The original production deployment design uses containerized services and Kubernetes orchestration.

### Deployment Components

| Component | Responsibility |
| :--- | :--- |
| **Docker** | Containerization |
| **K3s** | Kubernetes orchestration |
| **Oracle Cloud** | Infrastructure hosting |
| **Cloudflare Tunnel** | Secure backend ingress |
| **Vercel** | Frontend hosting |
| **GitHub Actions** | CI/CD automation |
| **Redis** | Queue and caching infrastructure |
| **Neon PostgreSQL** | Persistent database |
| **Prometheus** | Metrics collection |
| **Grafana** | Monitoring dashboards |

### Safe Kubernetes Secret Management

Production credentials should be injected through secure Kubernetes Secrets rather than stored directly in deployment manifests.

Example:

```bash
kubectl create secret generic museai-secrets \
  --from-env-file=/path/to/production.env \
  --dry-run=client -o yaml | kubectl apply -f -
```

Always verify deployment configuration and rollout status after applying infrastructure changes.

---

## 💥 Engineering Challenges & Lessons

### 1. Managing Long-Running AI Requests

**Challenge:** AI generation and document processing can take several seconds, making synchronous requests vulnerable to timeouts.

**Approach:** Use background processing with Redis and BullMQ to decouple long-running tasks from immediate API requests.

**Lesson:** Asynchronous job processing helps improve responsiveness and manage workloads more reliably.

### 2. Handling AI Provider Rate Limits

**Challenge:** External AI providers may return rate-limit errors or experience temporary service interruptions.

**Approach:** Use provider fallback strategies and graceful error handling where configured.

**Lesson:** AI applications should account for upstream service failures instead of assuming every external request will succeed.

### 3. Maintaining a Consistent User Interface

**Challenge:** Different pages and authentication components can develop inconsistent visual styles.

**Approach:** Introduce shared design tokens through global CSS variables and a consistent Clerk appearance configuration.

**Recent Improvement:** Replaced the dark terracotta interface with a light blue design system across the shared frontend theme and background components.

**Lesson:** Centralized design tokens make visual updates easier to maintain across large applications.

### 4. Managing Real-Time Application Updates

**Challenge:** Users need timely feedback when asynchronous operations are being processed.

**Approach:** Use Socket.io for real-time communication between the frontend and backend.

**Lesson:** Event-driven communication can provide a more responsive experience than relying exclusively on repeated polling.

---

## 🔐 Security Considerations

- Use Clerk for authentication.
- Keep private API keys and credentials in environment variables.
- Never expose backend secrets through frontend environment variables.
- Validate incoming API requests.
- Apply appropriate authentication and authorization checks.
- Use secure database connections.
- Configure CORS for trusted frontend origins.
- Avoid committing `.env` files or production secrets to GitHub.

---

## 📌 Future Improvements

- Expand the AI productivity tool collection.
- Improve dashboard analytics and activity history.
- Enhance mobile responsiveness.
- Add more personalization options.
- Improve AI response handling and loading states.
- Expand automated testing and CI/CD coverage.
- Continue refining the shared UI design system.

---

## 👩‍💻 Author

**Ritika Singh**

GitHub: [@Ritikasingh2004](https://github.com/Ritikasingh2004)

Repository: [MuseAI](https://github.com/Ritikasingh2004/MuseAI)

---

## 📄 License

This project is maintained by its author. Add a license file to the repository if you intend to distribute the project under a specific open-source license.