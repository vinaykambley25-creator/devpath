"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function DashboardCharts({
  weeklyActivity,
  stageBars,
}: {
  weeklyActivity: Array<{ day: string; minutes: number }>;
  stageBars: Array<{ name: string; score: number }>;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="glass-card rounded-2xl p-6">
        <h3 className="mb-4 text-sm font-bold text-white">Weekly Study Activity (Minutes)</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-strong)",
                  borderRadius: "10px",
                  color: "var(--text-heading)",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="minutes" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="mb-4 text-sm font-bold text-white">Skill Readiness Breakdown (%)</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stageBars}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} interval={0} angle={-20} textAnchor="end" height={48} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-strong)",
                  borderRadius: "10px",
                  color: "var(--text-heading)",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="score" fill="#0d9488" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
