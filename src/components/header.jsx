import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="nav">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}>
        Inicio
      </NavLink>

      <NavLink to="/noticias" className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}>
        Noticias
      </NavLink>

      <NavLink to="/mortandad" className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}>
        Mortandad
      </NavLink>
    </nav>
  );
}
