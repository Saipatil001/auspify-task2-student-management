import { useState } from "react";

const EMPTY = { name: "", rollNo: "", email: "", phone: "", department: "", year: "" };

export default function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial ? { ...EMPTY, ...initial } : EMPTY);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(initial);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const { name, rollNo, email, phone, department, year } = form;
      await onSave({ name, rollNo, email, phone, department, year: Number(year) });
      if (!isEdit) setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <h2>{isEdit ? `Edit ${initial.name}` : "Add a student"}</h2>

      <label>
        Full name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <div className="row">
        <label>
          Roll number
          <input name="rollNo" value={form.rollNo} onChange={handleChange} required />
        </label>
        <label>
          Year
          <select name="year" value={form.year} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="1">1st year</option>
            <option value="2">2nd year</option>
            <option value="3">3rd year</option>
            <option value="4">4th year</option>
          </select>
        </label>
      </div>

      <label>
        Department
        <input name="department" value={form.department} onChange={handleChange} required
          placeholder="e.g. AIML" />
      </label>

      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>

      <label>
        Phone
        <input name="phone" value={form.phone} onChange={handleChange}
          inputMode="numeric" pattern="[0-9]{10}" title="10-digit phone number" />
      </label>

      {error && <p className="error">{error}</p>}

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Add student"}
        </button>
        {isEdit && (
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
