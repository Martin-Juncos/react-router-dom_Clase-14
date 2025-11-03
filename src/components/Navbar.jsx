import { NavLink } from "react-router";

function Navbar() {
  return (
    <div className="nav">
      <NavLink
        className={({ isActive }) => (isActive ? "active" : null)}
        to="/"
      >
        Home
      </NavLink>
      <NavLink to="/detail">Detalle</NavLink>
      <NavLink to="/about">Acerca</NavLink>
      <NavLink to="/products">Productos</NavLink>
      <NavLink to="/cursos">Cursos</NavLink>
    </div>
  );
}

export default Navbar;
