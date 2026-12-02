<div align="center">

# CodeMentor — AI Code Interview & DSA Practice Platform

A full-stack **MERN + Docker + Groq AI** coding interview preparation platform featuring **353 pattern-first DSA problems**, direct LeetCode practice links, a **multi-language online IDE** (JavaScript, Python, Java, C++), analytics dashboards, and dynamic AI code reviews.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://code-mentor-roan.vercel.app)
[![Backend API](https://img.shields.io/badge/API-Render_Docker-46E3B7?style=flat-square&logo=render&logoColor=black)](https://code-mentor-api.onrender.com/api/test)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Multi--Lang-2496ED?style=flat-square&logo=docker&logoColor=white)](./backend/Dockerfile)
[![Groq AI](https://img.shields.io/badge/Groq-AI_Review-EA580C?style=flat-square)](https://groq.com)

</div>

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure login, registration, and session validation
- 📚 **353 DSA Sheet & 19-Pattern Roadmap** — Covers Blind 75, NeetCode 150, Striver SDE, and LeetCode Top 150 with bookmarks, notes, and LeetCode redirects
- 💻 **Multi-Language Coding IDE** — Compile and run **JavaScript, Python, Java, and C++** against LeetCode-style test cases and custom inputs
- 🧠 **Dynamic AI Code Review** — Groq LLM + rule-based evaluation scoring efficiency, readability, edge cases, Big-O complexity, and line feedback
- 📊 **Analytics Dashboard & Skill Charts** — 14-day submission trends, 12-week consistency heatmap, difficulty donut, and weak-area drills
- 🏆 **Mock Interviews & Leaderboard** — Timed interview practice and global ranking

---

## 🏗 System Architecture

```mermaid
flowchart TD
    Client["React + Tailwind Frontend (Vercel)"] -->|"REST API (/api/*)"| Server["Express API Server (Render Docker)"]
    Client -->|"Instant JS Fallback"| BrowserJS["In-Browser JS Runner"]
    Server --> Auth["JWT Auth & Analytics Controllers"]
    Server --> Runner["Multi-Language Runner (Node, Python3, javac, g++)"]
    Server --> AI["Groq AI + Rule-Based Analyzer"]
    Auth --> DB[("MongoDB Atlas")]
    AI --> DB
```

<div align="center">
  <img src="./frontend/public/og-banner.jpg" alt="CodeMentor Simulator Preview" width="620" />
</div>

---

## 🛠 Tech Stack

- **Frontend:** React 19, Tailwind CSS, CodeMirror / Monaco Editor, Recharts, Axios
- **Backend:** Node.js, Express.js, Mongoose, JWT, Groq SDK, Docker (`python3`, `default-jdk`, `g++`)
- **Database & Deployment:** MongoDB Atlas, Vercel (Frontend), Render Docker (Backend)

---

## ⚙️ Quick Setup

```bash
git clone https://github.com/madupojumounika/code-mentor.git
cd code-mentor
```

**Backend (`backend/.env` → `PORT=5000`, `MONGO_URI`, `JWT_SECRET`, `GROQ_API_KEY`):**
```bash
cd backend && npm install && npm start
```

**Frontend (new terminal):**
```bash
cd frontend && npm install && npm start
```

---

## 📫 Connect With Me

- 💼 **LinkedIn:** https://www.linkedin.com/in/mounikamadupoju/
- 🐦 **Twitter (X):** https://x.com/Mouni_Madupoju
- 📧 **Email:** madupojumounika0@gmail.com

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
