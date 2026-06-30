import { useEffect, useState } from "react";
import { api } from "../utils/api";

const RECORD_TYPES = ["VACCINATION", "TREATMENT", "CHECKUP", "DEWORMING"];
const OUTCOMES = ["HEALTHY", "RECOVERING", "CRITICAL"];

function HealthModal({ animals, onSave, onClose }) {
  const [form, setForm] = useState({
    animalId: animals[0]?.id || "",
    recordType: "VACCINATION", description: "", medication: "",
    dosage: "", veterinarian: "", date: new Date().toISOString().split("T")[0],
    nextDueDate: "", outcome: "HEALTHY", notes: ""
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const { animalId, ...record } = form;
    await api.createHealthRecord(animalId, { ...record, dosage: parseFloat(record.dosage) || null });
    onSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">Add Health Record</h3>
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
              <label>Record Type *</label>
              <select required value={form.recordType} onChange={e => set("recordType", e.target.value)}>
                {RECORD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group full-width">
              <label>Description *</label>
              <input required value={form.description} onChange={e => set("description", e.target.value)} placeholder="e.g. FMD Vaccination - Annual" />
            </div>
            <div className="form-group">
              <label>Medication</label>
              <input value={form.medication} onChange={e => set("medication", e.target.value)} placeholder="Drug / vaccine name" />
            </div>
            <div className="form-group">
              <label>Dosage (ml)</label>
              <input type="number" step="0.1" value={form.dosage} onChange={e => set("dosage", e.target.value)} placeholder="0.0" />
            </div>
            <div className="form-group">
              <label>Veterinarian</label>
              <input value={form.veterinarian} onChange={e => set("veterinarian", e.target.value)} placeholder="Dr. Name" />
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input required type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Next Due Date</label>
              <input type="date" value={form.nextDueDate} onChange={e => set("nextDueDate", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Outcome</label>
              <select value={form.outcome} onChange={e => set("outcome", e.target.value)}>
                {OUTCOMES.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className="form-group full-width">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Any additional notes…" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Record</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Health() {
  const [records, setRecords] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("ALL");

  const load = async () => {
    setLoading(true);
    const [r, a] = await Promise.all([api.getAllHealthRecords(), api.getAnimals()]);
    setRecords(r.data);
    setAnimals(a.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this health record?")) return;
    await api.deleteHealthRecord(id);
    load();
  };

  const filtered = filter === "ALL" ? records : records.filter(r => r.recordType === filter);

  const outcomeBadge = (o) => ({ HEALTHY: "healthy", RECOVERING: "recovering", CRITICAL: "critical" }[o] || "");

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Health & Vaccination</h2>
          <p className="page-subtitle">{records.length} health records</p>
        </div>
        <button className="btn btn-primary" disabled={animals.length === 0} onClick={() => setShowModal(true)}>
          ＋ Add Record
        </button>
      </div>

      {animals.length === 0 && (
        <div className="alert alert-warn" style={{ marginBottom: 20 }}>
          ⚠️ Register animals first before adding health records.
        </div>
      )}

      <div className="filter-tabs">
        {["ALL", ...RECORD_TYPES].map(t => (
          <button key={t} className={`filter-tab${filter === t ? " active" : ""}`} onClick={() => setFilter(t)}>
            {t === "ALL" ? "All" : t}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner">Loading health records…</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">💉</div>
            <p>No health records found. Log treatments, vaccines, and check-ups here.</p>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Animal</th>
                <th>Type</th>
                <th>Description</th>
                <th>Medication</th>
                <th>Vet</th>
                <th>Date</th>
                <th>Next Due</th>
                <th>Outcome</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <span className="tag-number">{r.animal?.tagNumber}</span>
                    {r.animal?.name && <span style={{ marginLeft: 6, color: "var(--text-secondary)" }}>{r.animal.name}</span>}
                  </td>
                  <td><span className="badge badge-active" style={{ fontSize: 10 }}>{r.recordType}</span></td>
                  <td style={{ color: "var(--text-primary)" }}>{r.description}</td>
                  <td>{r.medication || "—"}</td>
                  <td>{r.veterinarian || "—"}</td>
                  <td>{r.date}</td>
                  <td style={{ color: r.nextDueDate ? "var(--amber)" : "var(--text-muted)" }}>
                    {r.nextDueDate || "—"}
                  </td>
                  <td>
                    <span className={`badge badge-${outcomeBadge(r.outcome)}`}>{r.outcome}</span>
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
        <HealthModal animals={animals} onSave={() => { setShowModal(false); load(); }} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
