import { useNavigate } from "react-router";

function NavegarPagina() {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={() => navigate(-1)}>Prev</button>
      <button onClick={() => navigate(1)}>Next</button>
    </div>
  );
}

export default NavegarPagina;
