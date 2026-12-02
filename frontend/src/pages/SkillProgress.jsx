import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import api from "../api/axios";
import Button from "../components/Button";

const WARM_PALETTE = [
  "#EA580C",
  "#D97706",
  "#059669",
  "#B45309",
  "#DC2626",
  "#78716C",
  "#F97316",
  "#15803D",
];

const SkillProgress = () => {
  const navigate = useNavigate();
  const [skillProgressData, setSkillProgressData] = useState([]);
  const [weakAreasData, setWeakAreasData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [skills, setSkills] = useState([]);
  const [activeSkills, setActiveSkills] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => {
        const data = res.data;
        const chartData = [];
        const skillsActiveState = {};
        const weakData = [];
        const pieChart = [];

        (data.skills || []).forEach((skill, idx) => {
          skillsActiveState[skill.name] = true;

          if (skill.history && skill.history.length) {
            skill.history.forEach((h) => {
              chartData.push({
                day: h.date,
                pattern: skill.name,
                score: h.score,
              });
            });
          }

          pieChart.push({
            name: skill.name,
            value: skill.score,
            color: WARM_PALETTE[idx % WARM_PALETTE.length],
          });

          if (skill.score < 80) {
            weakData.push({
              area: skill.name,
              score: skill.score,
              color: skill.score < 60 ? "#DC2626" : "#D97706",
            });
          }
        });

        setSkillProgressData(chartData);
        setWeakAreasData(weakData);
        setPieData(pieChart);
        setSkills(data.skills || []);
        setActiveSkills(skillsActiveState);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 dark:bg-obsidian-950">
        <p className="text-sm font-semibold text-stone-500 dark:text-stone-400 animate-pulse">
          Loading Skill Analytics...
        </p>
      </div>
    );
  }

  const patterns = Array.from(new Set(skillProgressData.map((d) => d.pattern)));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-cream-50 dark:bg-obsidian-900 p-3 rounded-xl shadow-editorial border border-cream-300 dark:border-obsidian-700 text-stone-900 dark:text-cream-50 text-xs">
          {payload.map((p, idx) => (
            <div key={idx}>
              <span className="font-bold">{p.name}</span>: {p.value}%
              <div className="text-stone-500 dark:text-stone-400">{p.payload.day}</div>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-obsidian-950 px-5 sm:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ember-600 dark:text-ember-400 mb-1">
              Performance Analytics
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight">
              Skill Progress &amp; Pattern Mastery
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Monitor historical accuracy across algorithmic patterns and diagnose weak areas.
            </p>
          </div>
          <Button onClick={() => navigate("/problems")}>Open 350+ DSA Sheet</Button>
        </div>

        {skills.length === 0 ? (
          <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-12 text-center shadow-editorial">
            <h2 className="text-xl font-bold text-stone-900 dark:text-cream-50 mb-2">
              No analytics data yet
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">
              Submit solutions in the Coding Simulator to generate your pattern mastery charts.
            </p>
            <Button onClick={() => navigate("/simulator")}>Go to Coding Simulator</Button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {patterns.map((pattern) => (
                <button
                  key={pattern}
                  onClick={() =>
                    setActiveSkills((prev) => ({
                      ...prev,
                      [pattern]: !prev[pattern],
                    }))
                  }
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    activeSkills[pattern]
                      ? "bg-ember-600 text-white"
                      : "bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300"
                  }`}
                >
                  {pattern}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-4">
                  Accuracy Over Time
                </h2>
                <ResponsiveContainer width="100%" height={290}>
                  <LineChart data={skillProgressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D4BEA2" opacity={0.35} />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    {patterns.map((pattern, idx) =>
                      activeSkills[pattern] ? (
                        <Line
                          key={pattern}
                          type="monotone"
                          dataKey={(d) => (d.pattern === pattern ? d.score : null)}
                          name={pattern}
                          stroke={WARM_PALETTE[idx % WARM_PALETTE.length]}
                          strokeWidth={2.5}
                          dot={{ r: 4 }}
                          connectNulls
                        />
                      ) : null
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-4">
                  Patterns Needing Attention (&lt; 80%)
                </h2>
                {weakAreasData.length === 0 ? (
                  <div className="h-[290px] flex items-center justify-center text-sm text-stone-500 dark:text-stone-400">
                    All practiced patterns are currently above 80% accuracy!
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={290}>
                    <BarChart data={weakAreasData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#D4BEA2" opacity={0.35} />
                      <XAxis dataKey="area" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                        {weakAreasData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-4">
                  Skill Distribution
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Legend verticalAlign="bottom" />
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={55}
                      outerRadius={95}
                      paddingAngle={3}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="lg:col-span-7 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial">
                <h2 className="text-lg font-extrabold text-stone-900 dark:text-cream-50 mb-5">
                  Topic Mastery Breakdown
                </h2>
                <div className="space-y-4">
                  {skills.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-bold text-stone-900 dark:text-cream-50">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            {skill.level}
                          </span>
                          <span className="font-mono font-bold text-ember-600 dark:text-ember-400">
                            {skill.score}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${skill.score}%`,
                            backgroundColor:
                              skill.score < 60
                                ? "#DC2626"
                                : WARM_PALETTE[idx % WARM_PALETTE.length],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SkillProgress;
