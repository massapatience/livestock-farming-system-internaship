import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

const SPECIES_COLORS = {
  CATTLE: "#aed581",
  POULTRY: "#ffca28",
  PIG: "#f48fb1",
  GOAT_SHEEP: "#81d4fa",
};

const SPECIES_EMOJI = {
  CATTLE: "🐄",
  POULTRY: "🐔",
  PIG: "🐷",
  GOAT_SHEEP: "🐐",
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [productionStats, setProductionStats] = useState(null);
  const [feedStats, setFeedStats] = useState(null);
  const [overdue, setOverdue] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    Promise.all([
      api.getDashboardStats(),
      api.getProductionStats(),
      api.getFeedStats(),
      api.getOverdueHealth(),
      api.getUpcomingHealth(14),
    ]).then(([s, p, f, od, up]) => {
      setStats(s.data);
      setProductionStats(p.data);
      setFeedStats(f.data);
      setOverdue(od.data);
      setUpcoming(up.data);
    }).catch(() => {});
  }, []);

  const speciesData = stats?.bySpecies
    ? Object.entries(stats.bySpecies).map(([k, v]) => ({ name: k, value: v }))
    : [];

  const productionData = productionStats?.byType
    ? Object.entries(productionStats.byType).map(([k, v]) => ({ name: k, quantity: parseFloat(v.toFixed(1)) }))
    : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Farm Overview</h2>
          <p className="page-subtitle">Live snapshot of your livestock operation</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        <div className="stat-card" style={{ "--accent": "var(--green-primary)" }}>
          <div className="stat-value">{stats?.totalAnimals ?? "—"}</div>
          <div className="stat-label">Total Animals</div>
          <div className="stat-icon">🐾</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--green-bright)" }}>
          <div className="stat-value">{stats?.activeAnimals ?? "—"}</div>
          <div className="stat-label">Active</div>
          <div className="stat-icon">✅</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--amber)" }}>
          <div className="stat-value">{stats?.quarantineAnimals ?? "—"}</div>
          <div className="stat-label">In Quarantine</div>
          <div className="stat-icon">⚠️</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--blue)" }}>
          <div className="stat-value">
            {productionStats?.totalRevenue != null
              ? `$${productionStats.totalRevenue.toFixed(0)}`
              : "—"}
          </div>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-icon">💰</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--amber-dim)" }}>
          <div className="stat-value">
            {feedStats?.totalCost != null
              ? `$${feedStats.totalCost.toFixed(0)}`
              : "—"}
          </div>
          <div className="stat-label">Feed Cost</div>
          <div className="stat-icon">🌾</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--red)" }}>
          <div className="stat-value">{overdue.length}</div>
          <div className="stat-label">Overdue Care</div>
          <div className="stat-icon">🚨</div>
        </div>
      </div>

      {/* Charts + Alerts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        {/* Species Breakdown */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: "var(--text-secondary)" }}>
            Livestock by Species
          </h3>
          {speciesData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={speciesData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value">
                    {speciesData.map((entry) => (
                      <Cell key={entry.name} fill={SPECIES_COLORS[entry.name] || "#66bb6a"} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }}
                    labelStyle={{ color: "var(--text-primary)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
                {speciesData.map((s) => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                    <span>{SPECIES_EMOJI[s.name] || "🐾"}</span>
                    <span style={{ color: "var(--text-secondary)" }}>{s.name.replace("_", " ")}</span>
                    <strong style={{ color: SPECIES_COLORS[s.name] }}>{s.value}</strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <p>No animal data yet</p>
            </div>
          )}
        </div>

        {/* Production Chart */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: "var(--text-secondary)" }}>
            Production by Type
          </h3>
          {productionData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={productionData} barSize={32}>
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }}
                />
                <Bar dataKey="quantity" fill="var(--green-primary)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🥛</div>
              <p>No production data yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Health Alerts */}
      {(overdue.length > 0 || upcoming.length > 0) && (
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: "var(--text-secondary)" }}>
            🩺 Health Alerts
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {overdue.slice(0, 5).map((r) => (
              <div key={r.id} className="alert alert-error">
                <span>🚨</span>
                <span>
                  <strong>{r.animal?.name || r.animal?.tagNumber}</strong> — {r.recordType} overdue
                  {r.nextDueDate && ` (was due ${r.nextDueDate})`}
                </span>
              </div>
            ))}
            {upcoming.slice(0, 5).map((r) => (
              <div key={r.id} className="alert alert-warn">
                <span>⏰</span>
                <span>
                  <strong>{r.animal?.name || r.animal?.tagNumber}</strong> — {r.recordType} due {r.nextDueDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
