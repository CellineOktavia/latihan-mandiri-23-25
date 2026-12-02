function ProdiCard({ prodi, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="card">
      <h3>{prodi.nama}</h3>
      <p>Jenjang: {prodi.jenjang}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(prodi)}>
            Edit
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={() => onHapus(prodi)}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiCard;