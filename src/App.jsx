import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Search from "./pages/Search.jsx";
import Details from "./pages/Details.jsx";
import Favorites from "./pages/Favorites.jsx";
import About from "./pages/About.jsx";

export default function App() {
  // 2D spotlight that follows the cursor
  const spot = (e) => {
    document.documentElement.style.setProperty("--mx", e.clientX + "px");
    document.documentElement.style.setProperty("--my", e.clientY + "px");
  };
  return (
    <div onMouseMove={spot}>
      <div className="bg"><div className="spotlight" /><div className="grain" /></div>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<Details />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h2 className="center">404 — scene not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}
