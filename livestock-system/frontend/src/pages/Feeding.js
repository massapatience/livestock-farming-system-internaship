import { useEffect, useState } from "react";
import { api } from "../utils/api";

const FEED_TYPES = ["HAY", "GRAIN", "PELLETS", "GRASS", "SUPPLEMENT"];
const FEEDING_TIMES = ["MORNING", "AFTERNOON", "EVENING"];

function FeedModal({ animals, onSave, onClose }) {
  const [form, setForm] = useState({
    animalId: animals[0]?.id || "",
    feedType: "HAY", quantityKg: "",
    feedingTime: "MORNING",
    date: new Date().toISOString().split("T")[0],
    costPerKg: "", notes: ""
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const { animalId, ...record } = form;
    await api.createFeedRecord(animalId, {
      ...record,
      quantityKg: parseFloat(record.quantityKg),
      costPerKg: parseFloat(record.costPerKg) || null
    });
    onSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">Log Feeding</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Animal *</label>
              <select required value={form.animalId} onChange={e => set("animalId", e.target.value)}>
                {animals.map(a => (
                  <option key={a.id} value={a.id}>{a.tagNumber} {a.name ? `— ${a.name}` : ""}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Feed Type *</label>
              <select required value={form.feedType} onChange={e => set("feedType", e.target.value)}>
                {FEED_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity (kg) *</label>
              <input required type="number" step="0.1" value={form.quantityKg} onChange={e => set("quantityKg", e.target.value)} placeholder="0.0" />
            </div>
            <div className="form-group">
              <label>Cost per kg</label>
              <input type="number" step="0.01" value={form.costPerKg} onChange={e => set("costPerKg", e.target.value)} placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Feeding Time</label>
              <select value={form.feedingTime} onChange={e => set("feedingTime", e.target.value)}>
                {FEEDING_TIMES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input required type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
            <div className="form-group full-width">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Any observations…" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Log Feeding</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Feeding() {
  const [records, setRecords] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const load = async () => {
    setLoading(true);
    const [r, a, s] = await Promise.all([api.getAllFeedRecords(), api.getAnimals(), api.getFeedStats()]);
    setRecords(r.data);
    setAnimals(a.data);
    setStats(s.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this feed record?")) return;
    await api.deleteFeedRecord(id);
    load();
  };

  const totalKg = records.reduce((s, r) => s + (r.quantityKg || 0), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Feeding Log</h2>
          <p className="page-subtitle">{records.length} feeding records</p>
        </div>
        <button className="btn btn-primary" disabled={animals.length === 0} onClick={() => setShowModal(true)}>
          ＋ Log Feeding
        </button>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card" style={{ "--accent": "var(--amber)" }}>
          <div className="stat-value">{totalKg.toFixed(0)}<span style={{ fontSize: 16 }}> kg</span></div>
          <div className="stat-label">Total Feed</div>
          <div className="stat-icon">🌾</div>
        </div>
        <div className="stat-card" style={{ "--accent": "var(--amber-dim)" }}>
          <div className="stat-value">
            {stats?.totalCost != null ? `$${stats.totalCost.toFixed(2)}` : "—"}
          </div>
          <div className="stat-label">Total Cost</div>
          <div className="stat-icon">💵</div>
        </div>
        {stats?.byType && Object.entries(stats.byType).slice(0, 2).map(([type, qty]) => (
          <div key={type} className="stat-card" style={{ "--accent": "var(--green-muted)" }}>
            <div className="stat-value">{qty.toFixed(0)}<span style={{ fontSize: 16 }}> kg</span></div>
            <div className="stat-label">{type}</div>
            <div className="stat-icon">🌿</div>
          </div>
        ))}
      </div>

      {animals.length === 0 && (
        <div className="alert alert-warn" style={{ marginBottom: 20 }}>
          ⚠️ Register animals first before logging feed records.
        </div>
      )}

      {loading ? (
        <div className="spinner">Loading feed records…</div>
      ) : records.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">🌾</div>
            <p>No feeding records yet. Start tracking what your animals eat.</p>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Animal</th>
                <th>Feed Type</th>
                <th>Quantity</th>
                <th>Time</th>
                <th>Date</th>
                <th>Cost/kg</th>
                <th>Total Cost</th>
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r.id}>
                  <td>
                    <span className="tag-number">{r.animal?.tagNumber}</span>
                    {r.animal?.name && <span style={{ marginLeft: 6, color: "var(--text-secondary)" }}>{r.animal.name}</span>}
                  </td>
                  <td style={{ color: "var(--amber)" }}>{r.feedType}</td>
                  <td style={{ color: "var(--text-primary)", fontWeight: 600 }}>{r.quantityKg} kg</td>
                  <td>{r.feedingTime}</td>
                  <td>{r.date}</td>
                  <td>{r.costPerKg ? `$${r.costPerKg}` : "—"}</td>
                  <td style={{ color: "var(--green-bright)" }}>
                    {r.costPerKg ? `$${(r.quantityKg * r.costPerKg).toFixed(2)}` : "—"}
                  </td>
                  <td style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {r.notes || "—"}
                  </td>
                  <td>
                    <button className="btn btn-danger" onClick={() => deleteRecord(r.id)}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <FeedModal animals={animals} onSave={() => { setShowModal(false); load(); }} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
