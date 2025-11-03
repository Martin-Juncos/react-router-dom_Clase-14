import { Link, Outlet } from "react-router";

function Curso() {
  return (
    <div>
      <h3>Cursos</h3>
      <Link to="">Curso de inicio</Link>
      <Link to="backend">Backend</Link>
      <Link to="frontend">Frontend</Link>
      <Outlet />
    </div>
  );
}

export default Curso;
