import { items } from "../data/items.js";

export default function ManagePage() {
  return (
    <section>
      <h1>Kelola Course</h1>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Judul</th>
            <th>Level</th>
            <th>Durasi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.level}</td>
              <td>{item.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
