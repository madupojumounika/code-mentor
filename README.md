<div align="center">

<img src="./frontend/public/og-banner.jpg" alt="CodeMentor Banner" width="100%" />

# CodeMentor — 350+ DSA Sheet, Multi-Language IDE & AI Code Coach

**A full-stack MERN + Docker + Groq AI coding practice and technical interview platform** featuring 353 curated pattern-first DSA problems, LeetCode redirects, an online multi-language compiler (JavaScript, Python, Java, C++), mock interviews, skill analytics, and dynamic AI code reviews.

[![Live App](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://code-mentor-roan.vercel.app)
[![Backend API](https://img.shields.io/badge/API-Render_Docker-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://code-mentor-api.onrender.com/api/test)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express.js](https://img.shields.io/badge/Express-4.22-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Docker](https://img.shields.io/badge/Docker-Multi--Lang_Runner-2496ED?style=for-the-badge&logo=docker&logoColor=white)](./backend/Dockerfile)
[![Groq AI](https://img.shields.io/badge/Groq-Dynamic_LLM_Review-EA580C?style=for-the-badge)](https://groq.com)

</div>

---

## Key Features

- **353-Problem DSA Sheet (`/problems` & `/paths`)**: Pattern-organized catalog covering *Blind 75*, *NeetCode 150*, *Striver SDE*, and *LeetCode Top 150* with direct LeetCode redirects, bookmarks, personal notes, solve tracking, and company tags.
- **Multi-Language Coding Simulator & IDE (`/simulator`)**: Run and submit **JavaScript, Python, Java, and C++** solutions against JSON test cases or custom arguments. Includes `ListNode` / `TreeNode` builders, in-place `void` mutation support, separated `stdout` debug logs, unordered/float comparison, and an automatic in-browser JavaScript runner fallback (`browserJsRunner.js`).
- **Dynamic Groq AI + Rule-Based Code Review (`/feedback`)**: Automatically discovers active Groq chat models (`llama-3.3-70b-versatile`, etc.), analyzes submitted code against real test pass/fail results, and produces structured JSON scores (`Efficiency`, `Code Readability`, `Edge Cases`), actual vs. optimal Big-O complexity, and line-by-line feedback.
- **Mock Interviews (`/interview`) & Skill Analytics (`/dashboard`, `/skills`)**: Timed practice sessions, topic accuracy tracking, streak history, Recharts visualizations, and a global **Leaderboard (`/leaderboard`)**.
- **Warm Cream & Obsidian Dark UI**: Accessible light/dark themes with responsive navigation and JWT authentication.

---

## System Architecture Flowchart

```mermaid
flowchart TD
    User["Developer Browser (React + Tailwind CSS)"] -->|"Auth, Sheet, Simulator & Analytics"| Axios["Axios Client (JWT + Auto Local/Remote Routing)"]
    User -->|"Offline / Instant JS Fallback"| BrowserJS["In-Browser JS Test Runner (browserJsRunner.js)"]
    Axios -->|"REST API (/api/*)"| Express["Express API Server (Render Docker / Node 20)"]
    Express --> AuthMW["JWT Auth Middleware & Controllers"]
    Express --> Loader["Problem Loader & Seeder (353 Catalog + MongoDB)"]
    Express --> Runner["Multi-Language Runner (codeWrapper.js)"]
    Express --> AI["AI + Rule Code Reviewer (analyzeSubmission.js)"]
    AuthMW --> Mongo[("MongoDB Atlas (Users, Problems, Submissions)")]
    Loader --> Mongo
    Runner -->|"Node / Python3 / OpenJDK javac / g++"| Sandbox["Isolated Temp Workspace Batch Execution"]
    AI -->|"Dynamic Model Discovery"| Groq["Groq Chat Completions API"]
    AI -->|"Fallback / Verification"| Rule["Rule-Based Analyzer (ruleAnalyzer.js)"]
```

---

## Code Submission & AI Review Pipeline

```mermaid
flowchart LR
    Submit["1. Submit Code + Problem ID"] --> Resolve["2. Resolve Problem & 2+ JSON Test Cases"]
    Resolve --> Compile["3. Single-Compile & Run (JS / Py / Java / C++)"]
    Compile --> Judge["4. LeetCode Judge (Exact, Unordered, Float 1e-5, Stdout Split)"]
    Judge --> RuleEval["5. Rule Analyzer (Pass/Fail, Stub & Loop Complexity)"]
    Judge --> GroqEval["6. Groq AI (Numbered Code + Execution Ground Truth)"]
    RuleEval --> Merge["7. Structured Review JSON (1-10 Scores, Big-O, Line Tips)"]
    GroqEval --> Merge
    Merge --> Save[("8. Save Submission, Update User Skills & Streak")]
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, React Router v6, Tailwind CSS, CodeMirror / Monaco Editor, Recharts, Framer Motion, Axios |
| **Backend** | Node.js 20, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `groq-sdk` |
| **Compilers & Runtime** | Docker (`node:20-bookworm-slim`), OpenJDK (`javac` / `java`), GCC (`g++` C++17), Python 3 |
| **Database & Hosting** | MongoDB Atlas, Vercel (Frontend), Render Docker Web Service (Backend) |

---

## Project Structure

```text
code-mentor/
├── backend/
│   ├── controllers/        # Auth, dashboard, feedback, leaderboard, problems, simulator
│   ├── middleware/         # JWT protect middleware
│   ├── models/             # User, Problem, Submission schemas
│   ├── routes/             # Express route definitions
│   ├── utils/              # codeWrapper, analyzeSubmission, ruleAnalyzer, 353 DSA catalog
│   ├── Dockerfile          # Node 20 + Python 3 + OpenJDK + g++ container
│   └── server.js           # Express app, CORS, MongoDB connection & startup seeder
└── frontend/
    ├── public/             # og-banner.jpg, favicon.svg, index.html (OG/Twitter meta), manifest
    └── src/
        ├── api/            # Axios client (localhost vs Render) & auth endpoints
        ├── components/     # Navbars, AppLayout, CodeEditor, Button, Card
        ├── context/        # AuthContext (JWT expiry handling) & ThemeContext
        ├── data/           # 353-problem DSA catalog & remote merge helpers
        ├── pages/          # Home, Problems, LearningPaths, CodingSimulator, AIFeedback, etc.
        └── utils/          # browserJsRunner.js (in-browser JS & TreeNode/ListNode judge)
```

---

## Local Development Setup

### Prerequisites
- **Node.js 18+**
- **MongoDB Atlas URI** (or local MongoDB)
- Optional for Python/Java/C++ execution on localhost: **Python 3**, **JDK (`javac`)**, and **`g++`** *(in WSL/Ubuntu: `sudo apt update && sudo apt install -y default-jdk g++ python3`)*

### 1. Clone & Start Backend
```bash
git clone https://github.com/madupojumounika/code-mentor.git
cd code-mentor/backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GROQ_API_KEY=your_groq_api_key
```

Run the backend:
```bash
npm start
```

### 2. Start Frontend
Open a second terminal:
```bash
cd code-mentor/frontend
npm install
npm start
```

On `http://localhost:3000`, `axios.jsx` automatically connects to `http://localhost:5000/api`.

---

## Deployment

- **Backend (Render Docker):** Create a Web Service with Root Directory `backend`, Runtime **Docker** (uses [backend/Dockerfile](./backend/Dockerfile)), and set `MONGO_URI`, `JWT_SECRET`, and `GROQ_API_KEY`.
- **Frontend (Vercel):** Connect the repository with Root Directory `frontend` and set `REACT_APP_API_URL` to your Render backend URL.

---

## Connect With Me

- LinkedIn: https://www.linkedin.com/in/mounikamadupoju/
- Twitter (X): https://x.com/Mouni_Madupoju
- Email: madupojumounika0@gmail.com

If you found this project helpful, consider giving it a star on GitHub!
