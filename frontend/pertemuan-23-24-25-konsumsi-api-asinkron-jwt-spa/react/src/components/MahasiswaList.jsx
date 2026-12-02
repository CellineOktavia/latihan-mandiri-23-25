import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p>Tidak ada data mahasiswa.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id || m.id}
          mahasiswa={m}
          nama={m.nama}
          nim={m.nim}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;