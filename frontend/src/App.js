import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const CodingSimulator = lazy(() => import("./pages/CodingSimulator"));
const SkillProgress = lazy(() => import("./pages/SkillProgress"));
const AIFeedback = lazy(() => import("./pages/AIFeedback"));
const Problems = lazy(() => import("./pages/Problems"));
const LearningPaths = lazy(() => import("./pages/LearningPaths"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const MockInterview = lazy(() => import("./pages/MockInterview"));
const Profile = lazy(() => import("./pages/Profile"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-cream-100 dark:bg-obsidian-950">
    <div className="flex items-center gap-3 text-sm font-semibold text-stone-600 dark:text-stone-300">
      <span className="h-3 w-3 rounded-full bg-ember-500 animate-ping" />
      Loading workspace...
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            {/* PUBLIC */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/paths" element={<LearningPaths />} />
            <Route path="/leaderboard" element={<Leaderboard />} />

            {/* PROTECTED */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/simulator"
              element={
                <ProtectedRoute>
                  <CodingSimulator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/simulator/:problemId"
              element={
                <ProtectedRoute>
                  <CodingSimulator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/interview"
              element={
                <ProtectedRoute>
                  <MockInterview />
                </ProtectedRoute>
              }
            />
            <Route
              path="/skills"
              element={
                <ProtectedRoute>
                  <SkillProgress />
                </ProtectedRoute>
              }
            />
            <Route
              path="/feedback"
              element={
                <ProtectedRoute>
                  <AIFeedback />
                </ProtectedRoute>
              }
            />
            <Route
              path="/feedback/:submissionId"
              element={
                <ProtectedRoute>
                  <AIFeedback />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
