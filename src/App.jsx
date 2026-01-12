import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import Modal from "./Modal";

function App() {
  const [notas, setNotas] = useState(() => {
    const guardadas = localStorage.getItem("misNotas");
    if (guardadas) {
      return JSON.parse(guardadas);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("misNotas", JSON.stringify(notas));
  }, [notas]);

  

  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [notaEditando, setNotaEditando] = useState(null);

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const abrirModalNueva = () => {
    setTitulo("");
    setDescripcion("");
    setNotaEditando(null);
    setIsModalOpen(true);
  };

  const abrirModalEditar = (id) => {
    const nota = notas.find((n) => n.id === id);
    if (nota) {
      setTitulo(nota.titulo);
      setDescripcion(nota.descripcion);
      setNotaEditando(id);
      setIsModalOpen(true);
    }
  };

  const guardarNota = () => {
    if (!titulo.trim() || !descripcion.trim()) return;

    if (notaEditando) {
      setNotas(
        notas.map((n) =>
          n.id === notaEditando ? { ...n, titulo, descripcion } : n
        )
      );
    } else {
      const nuevaNota = {
        id: Date.now(),
        titulo,
        descripcion,
      };
      setNotas([nuevaNota, ...notas]);
    }
    setIsModalOpen(false);
    setTitulo("");
    setDescripcion("");
    setNotaEditando(null);
  };

  const borrarNota = (id) => {
    setNotas(notas.filter((n) => n.id !== id));
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    setTitulo("");
    setDescripcion("");
    setNotaEditando(null);
  };

  return (
    <div>
      <Header />
      <button onClick={abrirModalNueva}>Agregar Nota</button>
      <div>
        {notas.map((nota) => (
          <Note
            key={nota.id}
            nota={nota}
            onEdit={abrirModalEditar}
            onDelete={borrarNota}
          />
        ))}

        <Modal isOpen={isModalOpen} onClose={cerrarModal}>
          <h2>{notaEditando ? "Editar nota" : "Nueva Nota"}</h2>
          <div className="modal-campo">
            <input
              type="text"
              placeholder="titulo"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            ></input>
            <textarea
              placeholder="Descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
          </div>
          <button onClick={guardarNota}>
            {notaEditando ? "Guardar" : "Agregar"}
          </button>
        </Modal>
        <Footer />
      </div>
    </div>
  );
}

export default App;
