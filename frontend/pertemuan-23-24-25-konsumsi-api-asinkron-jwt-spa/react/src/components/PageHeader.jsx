import { Link, useLocation } from "react-router-dom";

function PageHeader({ judul }) {
  const { pathname } = useLocation();

  let judulAktif = judul;
  if (pathname === "/prodi") {
    judulAktif = "Program Studi";
  } else if (pathname === "/tentang") {
    judulAktif = "Tentang";
  }

  return (
    <header className="page-header">
      <h1>{judulAktif}</h1>
      <nav>
        <Link to="/">Daftar Mahasiswa</Link>
        {" | "}
        <Link to="/prodi">Program Studi</Link>
        {" | "}
        <Link to="/tentang">Tentang</Link>
      </nav>
    </header>
  );
}

export default PageHeader;