import { useLocation } from "react-router";

function PaginaActual() {
  const { pathname } = useLocation();
  return (
    <div>
      <span>Usted se encuentra en: </span>
      <span className="active">{pathname}</span>
    </div>
  );
}

export default PaginaActual;
