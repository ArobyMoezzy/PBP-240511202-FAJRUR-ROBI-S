export default function TodoStats({ todos }) {
  const belum = todos.filter((t) => !t.selesai).length;
  const selesai = todos.length - belum;
  return <p className="stats">{belum} belum selesai · {selesai} selesai · {todos.length} total</p>;
}
