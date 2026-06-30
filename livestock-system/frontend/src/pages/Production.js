import { useEffect, useState } from "react";
import { api } from "../utils/api";

const PRODUCT_TYPES = ["MILK", "EGGS", "WOOL", "MEAT_WEIGHT"];
const UNITS = { MILK: "LITERS", EGGS: "UNITS", WOOL: "KG", MEAT_WEIGHT: "KG" };
const QUALITIES = ["GRADE_A", "GRADE_B", "GRADE_C"];
const PRODUCT_EMOJI = { MILK:"🥛", EGGS:"🥚", WOOL:"🧶", MEAT_WEIGHT:"🥩" };

function ProductionModal({ animals, onSave, onClose }) {
  const [form, setForm] = useState({
    animalId: animals[0]?.id || "",
    productType: "MILK", quantity: "",
    unit: "LITERS",
    date: new Date().toISOString().split("T")[0],
    pricePerUnit: "", quality: "GRADE_A", notes: ""
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleProductType = (pt) => {
    set("productType", pt);
    setForm(f => ({ ...f, productType: pt, unit: UNITS[pt] || "KG" }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const { animalId, ...record } = form;
    await api.createProductionRecord(animalId, {
      ...record,
      quantity: parseFloat(record.quantity),
      pricePerUnit: parseFloat(record.pricePerUnit) || null
    });
    onSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">Log Production</h3>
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
              <label>Product Type *</label>
              <select required value={form.productType} onChange={e => handleProductType(e.target.value)}>
                {PRODUCT_TYPES.map(t => <option key={t} value={t}>{PRODUCT_EMOJI[t]} {t.replace("_", " ")}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity ({form.unit}) *</label>
              <input required type="number" step="0.01" value={form.quantity} onChange={e => set("quantity", e.target.value)} placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Price per {form.unit}</label>
              <input type="number" step="0.01" value={form.pricePerUnit} onChange={e => set("pricePerUnit", e.target.value)} placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Quality Grade</label>
              <select value={form.quality} onChange={e => set("quality", e.target.value)}>
                {QUALITIES.map(q => <option key={q} value={q}>{q.replace("_", " ")}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input required type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
            <div className="form-group full-width">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Quality observations, conditions…" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Log Production</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Production() {
  const [records, setRecords] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("ALL");

  const load = async () => {
    setLoading(true);
    const [r, a, s] = await Promise.all([api.getAllProductionRecords(), api.getAnimals(), api.getProductionStats()]);
    setRecords(r.data);
    setAnimals(a.data);
    setStats(s.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this production record?")) return;
    await api.deleteProductionRecord(id);
    load();
  };

  const filtered = filter === "ALL" ? records : records.filter(r => r.productType === filter);

  const qualityColor = (q) => ({ GRADE_A: "var(--green-bright)", GRADE_B: "var(--amber)", GRADE_C: "var(--red)" }[q] || "");

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Production Tracking</h2>
          <p className="page-subtitle">{records.length} production records</p>
        </div>
        <button className="btn btn-primary" disabled={animals.length === 0} onClick={() => setShowModal(true)}>
          ＋ Log Production
        </button>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card" style={{ "--accent": "var(--blue)" }}>
          <div className="stat-value">
            {stats?.totalRevenue != null ? `$${stats.totalRevenue.toFixed(2)}` : "—"}
          </div>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-icon">💰</div>
        </div>
        {stats?.byType && Object.entries(stats.byType).map(([type, qty]) => (
          <div key={type} className="stat-card" style={{ "--accent": "var(--green-primary)" }}>
            <div className="stat-value">{qty.toFixed(1)}</div>
            <div className="stat-label">{PRODUCT_EMOJI[type]} {type.replace("_", " ")}</div>
          </div>
        ))}
      </div>

      {animals.length === 0 && (
        <div className="alert alert-warn" style={{ marginBottom: 20 }}>
          ⚠️ Register animals first before logging production records.
        </div>
      )}

      <div className="filter-tabs">
        {["ALL", ...PRODUCT_TYPES].map(t => (
          <button key={t} className={`filter-tab${filter === t ? " active" : ""}`} onClick={() => setFilter(t)}>
            {t === "ALL" ? "All" : `${PRODUCT_EMOJI[t]} ${t.replace("_", " ")}`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner">Loading production records…</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">🥛</div>
            <p>No production records yet. Track milk, eggs, wool, and more.</p>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Animal</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Quality</th>
                <th>Date</th>
                <th>Price/Unit</th>
                <th>Revenue</th>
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
                  <td>{PRODUCT_EMOJI[r.productType]} {r.productType?.replace("_", " ")}</td>
                  <td style={{ color: "var(--text-primary)", fontWeight: 600 }}>{r.quantity}</td>
                  <td style={{ color: "var(--text-muted)" }}>{r.unit}</td>
                  <td style={{ color: qualityColor(r.quality), fontWeight: 500 }}>
                    {r.quality?.replace("_", " ")}
                  </td>
                  <td>{r.date}</td>
                  <td>{r.pricePerUnit ? `$${r.pricePerUnit}` : "—"}</td>
                  <td style={{ color: "var(--green-bright)", fontWeight: 600 }}>
                    {r.pricePerUnit ? `$${(r.quantity * r.pricePerUnit).toFixed(2)}` : "—"}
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
        <ProductionModal animals={animals} onSave={() => { setShowModal(false); load(); }} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
