import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./components/Home";
import Detail from "./components/Detail";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Error404 from "./components/Error404";
import Products from "./components/Products";
import PaginaActual from "./components/PaginaActual";
import Curso from "./components/Curso";
import CursoInicio from "./components/CursoInicio";
import CursoBackend from "./components/CursoBackend";
import CursoFrontend from "./components/CursoFrontend";
import NavegarPagina from "./components/NavegarPagina";

function App() {
  return (
    <>
      <PaginaActual />
      <br />
      <NavegarPagina />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />

        <Route path="/cursos" element={<Curso />}>
          <Route index element={<CursoInicio />} />
          <Route path="/cursos/backend" element={<CursoBackend />} />
          <Route path="/cursos/frontend" element={<CursoFrontend />} />
        </Route>

        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  );
}

export default App;
