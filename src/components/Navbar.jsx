import { NavLink, Link } from "react-router-dom";
import { useFavs } from "../FavContext.jsx";

export default function Navbar() {
  const { favs } = useFavs();
  return (
    <header className="nav">
      <Link to="/" className="logo">REEL<span>RUSH</span></Link>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/favorites">Favorites <b className="pill">{favs.length}</b></NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
