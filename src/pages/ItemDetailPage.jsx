import { Link, useParams } from "react-router-dom";
import { getItemById } from "../data/items.js";

export default function ItemDetailPage() {
  const { id } = useParams();
  const item = getItemById(id);

  if (!item) {
    return (
      <section>
        <h1>Item tidak ditemukan</h1>
        <Link to="/">Kembali ke katalog</Link>
      </section>
    );
  }

  return (
    <article>
      <h1>{item.title}</h1>
      <p className="meta">
        {item.level} · {item.duration}
      </p>
      <p>{item.description}</p>
      <Link to="/">Kembali ke katalog</Link>
    </article>
  );
}
