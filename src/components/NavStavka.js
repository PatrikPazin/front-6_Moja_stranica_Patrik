import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAktivnaSekcija } from '../sekcije';

function NavStavka({ l, onClick }) {
  const { pathname } = useLocation();
  const aktivna = useAktivnaSekcija();

  if (!l.sekcija) {
    return <NavLink to={l.to} end className="nav-link" onClick={onClick}>{l.naziv}</NavLink>;
  }
  const jeAktivna = pathname === "/" && aktivna === l.sekcija;
  return (
    <Link
      to={`/#${l.sekcija}`}
      className={"nav-link" + (jeAktivna ? " active" : "")}
      aria-current={jeAktivna ? "location" : undefined}
      onClick={onClick}
    >
      {l.naziv}
    </Link>
  );
}

export default NavStavka;
