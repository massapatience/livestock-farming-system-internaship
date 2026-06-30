import { useEffect, useState } from "react";
import { api } from "../utils/api";

const SPECIES_OPTIONS = ["CATTLE", "POULTRY", "PIG", "GOAT_SHEEP"];
const STATUS_OPTIONS = ["ACTIVE", "SOLD", "DECEASED", "QUARANTINE"];
const GENDER_OPTIONS = ["MALE", "FEMALE"];

const SPECIES_EMOJI = { CATTLE:"🐄", POULTRY:"🐔", PIG:"🐷", GOAT_SHEEP:"🐐" };

const speciesBadge = (s) => ({
  CATTLE: "cattle", POULTRY: "poultry", PIG: "pig", GOAT_SHEEP: "goat"
}[s] || "");

const statusBadge = (s) => s?.toLowerCase();

function AnimalModal({ animal, onSave, onClose }) {
  const [form, setForm] = useState(animal || {
    tagNumber: "", name: "", species: "CATTLE", breed: "",
    gender: "FEMALE", dateOfBirth: "", weightKg: "", status: "ACTIVE",
    acquiredDate: "", acquiredFrom: "", notes: ""
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...form, weightKg: parseFloat(form.weightKg) || null };
    if (animal?.id) {
      await api.updateAnimal(animal.id, payload);
    } else {
      await api.createAnimal(payload);
    }
    onSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">{animal?.id ? "Edit Animal" : "Register New Animal"}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Tag Number *</label>
              <input required value={form.tagNumber} onChange={e => set("tagNumber", e.target.value)} placeholder="e.g. COW-001" />
            </div>
            <div className="form-group">
              <label>Name</label>
              <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Bella" />
            </div>
            <div className="form-group">
              <label>Species *</label>
              <select required value={form.species} onChange={e => set("species", e.target.value)}>
                {SPECIES_OPTIONS.map(s => <option key={s} value={s}>{SPECIES_EMOJI[s]} {s.replace("_", " / ")}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Breed</label>
              <input value={form.breed} onChange={e => set("breed", e.target.value)} placeholder="e.g. Friesian" />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={form.gender} onChange={e => set("gender", e.target.value)}>
                {GENDER_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" value={form.dateOfBirth} onChange={e => set("dateOfBirth", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" step="0.1" value={form.weightKg} onChange={e => set("weightKg", e.target.value)} placeholder="0.0" />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={e => set("status", e.target.value)}>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Acquired Date</label>
              <input type="date" value={form.acquiredDate} onChange={e => set("acquiredDate", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Acquired From</label>
              <input value={form.acquiredFrom} onChange={e => set("acquiredFrom", e.target.value)} placeholder="Source / seller" />
            </div>
            <div className="form-group full-width">
              <label>Notes</label>
              <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Any additional notes…" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {animal?.id ? "Save Changes" : "Register Animal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Animals() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [modal, setModal] = useState(null); // null | "new" | animal object

  const load = async () => {
    setLoading(true);
    const res = await api.getAnimals();
    setAnimals(res.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteAnimal = async (id) => {
    if (!window.confirm("Remove this animal from the registry?")) return;
    await api.deleteAnimal(id);
    load();
  };

  const filtered = filter === "ALL" ? animals : animals.filter(a => a.species === filter);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Animal Registry</h2>
          <p className="page-subtitle">{animals.length} animals registered</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal("new")}>＋ Add Animal</button>
      </div>

      <div className="filter-tabs">
        {["ALL", ...SPECIES_OPTIONS].map(s => (
          <button key={s} className={`filter-tab${filter === s ? " active" : ""}`} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : `${SPECIES_EMOJI[s]} ${s.replace("_", " / ")}`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner">Loading animals…</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">🐾</div>
            <p>No animals found. Register your first animal to get started.</p>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Tag</th>
                <th>Name</th>
                <th>Species</th>
                <th>Breed</th>
                <th>Gender</th>
                <th>Weight</th>
                <th>Date of Birth</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td><span className="tag-number">{a.tagNumber}</span></td>
                  <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{a.name || "—"}</td>
                  <td>
                    <span className={`badge badge-${speciesBadge(a.species)}`}>
                      {SPECIES_EMOJI[a.species]} {a.species?.replace("_", "/")}
                    </span>
                  </td>
                  <td>{a.breed || "—"}</td>
                  <td>{a.gender}</td>
                  <td>{a.weightKg ? `${a.weightKg} kg` : "—"}</td>
                  <td>{a.dateOfBirth || "—"}</td>
                  <td>
                    <span className={`badge badge-${statusBadge(a.status)}`}>{a.status}</span>
                  </td>
                  <td style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => setModal(a)}>✏️</button>
                    <button className="btn btn-danger" onClick={() => deleteAnimal(a.id)}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <AnimalModal
          animal={modal === "new" ? null : modal}
          onSave={() => { setModal(null); load(); }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
