import { Link } from "react-router";

const productos = [
  { id: 1, nombre: "Notebook", precio: 150 },
  { id: 2, nombre: "Camara", precio: 100 },
  { id: 3, nombre: "Microfono", precio: 120 },
];

function Products() {
  return (
    <div>
      <h3>Products</h3>
      {productos.map((product) => (
        <Link to={`/detail/${product.id}`} key={product.id}>
          {product.nombre}
        </Link>
      ))}
    </div>
  );
}

export default Products;
