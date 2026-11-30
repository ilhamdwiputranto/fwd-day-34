import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import ItemDetailPage from "./pages/ItemDetailPage.jsx";

export default function App() {
  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand">
          AI Boost LMS
        </Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/items/:id" element={<ItemDetailPage />} />
        </Routes>
      </main>
    </>
  );
}
