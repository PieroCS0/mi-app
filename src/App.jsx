import { useState, useEffect } from "react";

function App() {
  const [texto, setTexto] = useState("");
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  function agregar() {
    if (texto.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto: texto, hecha: false }]);
    setTexto("");
  }

  function alternar(id) {
    setTareas(
      tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Mis tareas</h1>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && agregar()}
        placeholder="Escribe una tarea"
      />
      <button onClick={agregar}>Agregar</button>

      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.hecha}
              onChange={() => alternar(t.id)}
            />
            <span
              style={{ textDecoration: t.hecha ? "line-through" : "none" }}
            >
              {t.texto}
            </span>
            <button onClick={() => borrar(t.id)}>Borrar</button>
          </li>
        ))}
      </ul>

      <p>
        {tareas.filter((t) => t.hecha).length} de {tareas.length} completadas
      </p>
    </div>
  );
}

export default App;