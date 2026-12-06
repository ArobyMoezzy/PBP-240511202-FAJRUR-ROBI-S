import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem("todos-react")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("todos-react", JSON.stringify(todos));
  }, [todos]);

  const tambah = (teks) => setTodos((prev) => [
    ...prev, { id: `${Date.now()}-${Math.random()}`, teks, selesai: false }
  ]);
  const hapus = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const toggle = (id) => setTodos((prev) =>
    prev.map((t) => t.id === id ? { ...t, selesai: !t.selesai } : t)
  );

  return (
    <main className="app">
      <p className="eyebrow">PEMROGRAMAN BERBASIS PLATFORM</p>
      <h1>To-Do List <span>React</span></h1>
      <p className="intro">Atur aktivitasmu, satu tugas dalam satu waktu.</p>
      <TodoForm onTambah={tambah} />
      <TodoStats todos={todos} />
      <TodoList todos={todos} onHapus={hapus} onToggle={toggle} />
    </main>
  );
}
