import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { getProfile, updateUserProfile } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import { FaCheckCircle, FaClock, FaCode, FaRobot, FaSave } from "react-icons/fa";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [targetRole, setTargetRole] = useState(user?.targetRole || "Software Engineer");
  const [preferredLanguage, setPreferredLanguage] = useState(
    user?.preferredLanguage || "javascript"
  );
  const [bio, setBio] = useState(user?.bio || "");

  const [submissions, setSubmissions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [selectedCode, setSelectedCode] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await getProfile();
        setName(profile.name || "");
        setTargetRole(profile.targetRole || "Software Engineer");
        setPreferredLanguage(profile.preferredLanguage || "javascript");
        setBio(profile.bio || "");
      } catch {
        // fallback
      }

      try {
        const subs = await api.get("/simulator/submissions");
        setSubmissions(subs.data || []);
      } catch {
        setSubmissions([]);
      }
    };
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage("");
    try {
      const res = await updateUserProfile({
        name,
        targetRole,
        preferredLanguage,
        bio,
      });
      if (res.user) updateUser(res.user);
      setSaveMessage("Profile preferences saved.");
    } catch (err) {
      setSaveMessage(err.response?.data?.message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 sm:p-7 shadow-editorial">
            <div className="flex items-center gap-4 pb-5 border-b border-cream-200 dark:border-obsidian-800 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-ember-600 text-white flex items-center justify-center text-2xl font-extrabold">
                {(name || user?.name || "U").charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-stone-900 dark:text-cream-50">
                  {name || user?.name}
                </h1>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {user?.email}
                </p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Target Role
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Backend Engineer, SDE II"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Interview Goal / Bio
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Preparing for upcoming DSA interviews..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-sm text-stone-900 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-ember-500"
                />
              </div>

              {saveMessage && (
                <p className="text-xs font-semibold text-ember-600 dark:text-ember-400">
                  {saveMessage}
                </p>
              )}

              <Button type="submit" disabled={saving} className="w-full py-2.5">
                <FaSave /> {saving ? "Saving..." : "Save Preferences"}
              </Button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 sm:p-7 shadow-editorial">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-extrabold text-stone-900 dark:text-cream-50">
                  Submission History
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Reopen submitted code or inspect saved AI complexity reviews.
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300">
                {submissions.length} submissions
              </span>
            </div>

            {submissions.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-cream-300 dark:border-obsidian-700 rounded-xl">
                <p className="text-sm text-stone-500 dark:text-stone-400 mb-3">
                  You haven&apos;t submitted any solutions yet.
                </p>
                <Button onClick={() => navigate("/simulator")}>
                  Open Coding Simulator
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub) => (
                  <div
                    key={sub._id}
                    className="p-4 rounded-xl bg-cream-100/70 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                            sub.passed
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                          }`}
                        >
                          <FaCheckCircle className="text-[10px]" />{" "}
                          {sub.passed ? "Accepted" : "Attempted"}
                        </span>
                        <span className="font-bold text-sm text-stone-900 dark:text-cream-50">
                          {sub.problemTitle || sub.problemId}
                        </span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300">
                          {sub.language}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
                        <span className="inline-flex items-center gap-1">
                          <FaClock className="text-[10px]" />{" "}
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </span>
                        {sub.score > 0 && <span>Review Score: {sub.score}%</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSelectedCode(sub)}
                        className="px-3 py-1.5 rounded-lg border border-cream-300 dark:border-obsidian-700 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-200 dark:hover:bg-obsidian-800 inline-flex items-center gap-1"
                      >
                        <FaCode /> Code
                      </button>
                      <button
                        onClick={() => navigate(`/feedback/${sub._id}`)}
                        className="px-3 py-1.5 rounded-lg bg-ember-600 hover:bg-ember-700 text-white text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <FaRobot /> Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedCode && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCode(null)}
        >
          <div
            className="w-full max-w-3xl bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl shadow-editorial-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-cream-300 dark:border-obsidian-800 flex items-center justify-between">
              <h3 className="font-bold text-stone-900 dark:text-cream-50">
                {selectedCode.problemTitle || selectedCode.problemId} ({selectedCode.language})
              </h3>
              <button
                onClick={() => setSelectedCode(null)}
                className="text-xs font-bold px-3 py-1 rounded-lg bg-cream-200 dark:bg-obsidian-800"
              >
                Close
              </button>
            </div>
            <pre className="p-5 font-mono text-xs sm:text-sm overflow-auto max-h-[65vh] bg-obsidian-950 text-cream-100">
              <code>{selectedCode.code}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
