import { useParams } from "react-router";

const productos = [
  { id: 1, nombre: "Notebook", precio: 150 },
  { id: 2, nombre: "Camara", precio: 100 },
  { id: 3, nombre: "Microfono", precio: 120 },
];

function Detail() {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === Number(id));

  return (
    <div>
      <h3>Detalle del producto</h3>
      <h2>{producto.nombre}</h2>
      <p>$ {producto.precio}</p>
    </div>
  );
}

export default Detail;
