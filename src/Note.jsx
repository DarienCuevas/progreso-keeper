function Note({nota, onEdit, onDelete}) {
  return (
    <div id="Note">
      <h1>{nota.titulo}</h1>
      <p>{nota.descripcion}</p>

      <button onClick={() => onEdit(nota.id)}>Editar</button>
      <button onClick={() => onDelete(nota.id)}>Eliminar</button>
    </div>
);
}

export default Note;