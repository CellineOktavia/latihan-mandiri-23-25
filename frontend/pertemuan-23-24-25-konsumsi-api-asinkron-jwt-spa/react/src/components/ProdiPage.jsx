import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";
import LoginForm from "./LoginForm";
import SearchBar from "./SearchBar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data.data || [];
        setProdi(list);
      })
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  function tanganiErrorApi(err, pesanDefault) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingProdi(null);
      alert("Sesi login Anda telah habis atau tidak valid. Silakan login ulang.");
      return;
    }

    const pesanServer = err.response?.data?.message || err.response?.data?.error;
    const pesanAkhir = pesanServer || pesanDefault;
    setActionError(pesanAkhir);
    alert(pesanAkhir);
  }

  async function handleTambah(prodiBaru) {
    setActionError("");
    try {
      const res = await api.post("/prodi", prodiBaru);
      const dataBaru = res.data.data || res.data;
      setProdi((prev) => [...prev, dataBaru]);
      return true;
    } catch (err) {
      tanganiErrorApi(err, "Gagal menambah program studi");
      return false;
    }
  }

  async function handleUpdate(id, dataTerbaru) {
    setActionError("");
    try {
      const res = await api.put(`/prodi/${id}`, dataTerbaru);
      const dataUpdated = res.data.data || res.data;
      setProdi((prev) =>
        prev.map((p) => ((p._id || p.id) === id ? { ...p, ...dataUpdated } : p))
      );
      setEditingProdi(null);
      return true;
    } catch (err) {
      tanganiErrorApi(err, "Gagal memperbarui program studi");
      return false;
    }
  }

  async function handleHapus(item) {
    const id = item._id || item.id;
    const yakin = window.confirm(
      `Apakah Anda yakin ingin menghapus program studi ${item.nama}?`
    );
    if (!yakin) return;

    setActionError("");
    try {
      await api.delete(`/prodi/${id}`);
      setProdi((prev) => prev.filter((p) => (p._id || p.id) !== id));

      if (editingProdi && (editingProdi._id || editingProdi.id) === id) {
        setEditingProdi(null);
      }
    } catch (err) {
      tanganiErrorApi(err, "Gagal menghapus program studi");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingProdi(null);
    setActionError("");
  }

  const prodiTersaring = prodi.filter((p) =>
    p.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingProdi={editingProdi}
            onBatalEdit={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {actionError && <p className="error">{actionError}</p>}
      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodiTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(item) => setEditingProdi(item)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

export default ProdiPage;