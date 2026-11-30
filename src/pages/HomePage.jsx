import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function HomePage() {
  return (
    <section>
      <h1>Katalog Course</h1>
      <ul className="card-grid">
        {items.map((item) => (
          <li key={item.id} className="card">
            <h2>{item.title}</h2>
            <p className="meta">
              {item.level} · {item.duration}
            </p>
            <Link to={`/items/${item.id}`}>Lihat detail</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
