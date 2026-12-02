import ProdiCard from "./ProdiCard";

function ProdiList({ prodi, isLoggedIn, onEdit, onHapus }) {
  if (prodi.length === 0) {
    return <p className="empty">Belum ada data program studi.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {prodi.map((item) => (
        <ProdiCard
          key={item._id || item.id}
          prodi={item}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default ProdiList;