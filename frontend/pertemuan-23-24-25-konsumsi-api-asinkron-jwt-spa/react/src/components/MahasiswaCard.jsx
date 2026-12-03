function MahasiswaCard({ mahasiswa, nama, nim, isLoggedIn, onEdit, onHapus }) {
  const prodiInfo = mahasiswa?.prodiId?.nama
    ? `${mahasiswa.prodiId.nama}${
        mahasiswa.prodiId.jenjang ? ` (${mahasiswa.prodiId.jenjang})` : ""
      }`
    : "-";

  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>
      <p>Prodi: {prodiInfo}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>
          <button type="button" onClick={() => onHapus(mahasiswa)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;