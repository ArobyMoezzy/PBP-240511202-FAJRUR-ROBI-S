import { useState } from "react";

export default function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!teks.trim()) return;
    onTambah(teks.trim());
    setTeks("");
  };
  return (
    <form onSubmit={submit} className="form">
      <input value={teks} onChange={(e) => setTeks(e.target.value)}
        placeholder="Tulis tugas baru..." aria-label="Tugas baru" />
      <button type="submit">Tambah</button>
    </form>
  );
}
