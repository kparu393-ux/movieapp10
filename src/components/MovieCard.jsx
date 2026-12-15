import { Link } from "react-router-dom";
import Tilt from "./Tilt.jsx";
import { useFavs } from "../FavContext.jsx";
import { hasPoster } from "../api.js";

export default function MovieCard({ m }) {
  const { isFav, toggle } = useFavs();
  const fav = isFav(m.imdbID);
  return (
    <Tilt className="mcard">
      <button className={`heart ${fav ? "on" : ""}`} onClick={() => toggle(m)} aria-label={fav ? "Remove from favorites" : "Add to favorites"}>
        {fav ? "♥" : "♡"}
      </button>
      <Link to={`/movie/${m.imdbID}`}>
        {hasPoster(m.Poster)
          ? <img src={m.Poster} alt={m.Title} loading="lazy" />
          : <div className="noposter">🎬</div>}
        <div className="info"><h4>{m.Title}</h4><span>{m.Year}</span></div>
      </Link>
    </Tilt>
  );
}
