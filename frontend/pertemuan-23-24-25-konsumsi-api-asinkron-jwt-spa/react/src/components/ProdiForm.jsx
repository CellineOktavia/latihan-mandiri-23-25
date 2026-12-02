import { useEffect, useState } from "react";

const JENJANG_VALID = ["D3", "S1", "S2"];

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama program studi wajib diisi";
  if (!JENJANG_VALID.includes(form.jenjang)) {
    errors.jenjang = "Jenjang harus D3, S1, atau S2";
  }
  return errors;
}

function ProdiForm({ onTambah, onUpdate, editingProdi, onBatalEdit }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editingProdi) {
      setForm({
        nama: editingProdi.nama,
        jenjang: editingProdi.jenjang || "S1",
      });
    } else {
      setForm({ nama: "", jenjang: "S1" });
    }
    setErrors({});
    setTouched({});
  }, [editingProdi]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, jenjang: true });
    if (Object.keys(validationErrors).length > 0) return;

    let berhasil = false;
    if (editingProdi) {
      const id = editingProdi._id || editingProdi.id;
      berhasil = await onUpdate(id, { ...form });
    } else {
      berhasil = await onTambah({ ...form });
    }

    if (berhasil) {
      setForm({ nama: "", jenjang: "S1" });
      setTouched({});
      setErrors({});
    }
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama Program Studi"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && (
          <span className="error">{errors.nama}</span>
        )}
      </div>

      <div className="field">
        <select
          name="jenjang"
          value={form.jenjang}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
        {touched.jenjang && errors.jenjang && (
          <span className="error">{errors.jenjang}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
          {editingProdi ? "Simpan" : "Tambah"}
        </button>

        {editingProdi && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onBatalEdit}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ProdiForm;