import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import ProdiPage from "./components/ProdiPage";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    api
      .get("/mahasiswa")
      .then((res) => setMahasiswa(res.data.data || res.data))
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));

    api
      .get("/prodi")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data.data || [];
        setProdiList(list);
      })
      .catch(() => {});
  }, []);

  function tanganiErrorApi(err, pesanDefault) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setEditingMahasiswa(null);
      alert("Sesi login Anda telah habis atau tidak valid. Silakan login ulang.");
      return;
    }

    const pesanServer = err.response?.data?.message || err.response?.data?.error;
    alert(pesanServer || pesanDefault);
  }

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      const dataBaru = res.data.data || res.data;
      setMahasiswa((prev) => [...prev, dataBaru]);
      return true;
    } catch (err) {
      tanganiErrorApi(err, "Gagal menambah data mahasiswa");
      return false;
    }
  }

  async function handleUpdate(id, dataTerbaru) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, dataTerbaru);
      const dataUpdated = res.data.data || res.data;
      setMahasiswa((prev) =>
        prev.map((m) => ((m._id || m.id) === id ? { ...m, ...dataUpdated } : m))
      );
      setEditingMahasiswa(null);
      return true;
    } catch (err) {
      tanganiErrorApi(err, "Gagal memperbarui data mahasiswa");
      return false;
    }
  }

  async function handleHapus(item) {
    const id = item._id || item.id;
    const yakin = window.confirm(
      `Apakah Anda yakin ingin menghapus data ${item.nama}?`
    );
    if (!yakin) return;

    try {
      await api.delete(`/mahasiswa/${id}`);
      setMahasiswa((prev) => prev.filter((m) => (m._id || m.id) !== id));

      if (editingMahasiswa && (editingMahasiswa._id || editingMahasiswa.id) === id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      tanganiErrorApi(err, "Gagal menghapus data mahasiswa");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingMahasiswa(null);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingMahasiswa={editingMahasiswa}
            onBatalEdit={() => setEditingMahasiswa(null)}
            prodiList={prodiList}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(item) => setEditingMahasiswa(item)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;