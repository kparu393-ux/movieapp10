import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovie, ratingToPercent, hasPoster } from "../api.js";
import { useFavs } from "../FavContext.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";

export default function Details() {
  const { id } = useParams();
  const { isFav, toggle } = useFavs();
  const [m, setM] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctrl = new AbortController();
    setM(null); setError("");
    getMovie(id, ctrl.signal).then(setM).catch((e) => e.name !== "AbortError" && setError(e.message));
    return () => ctrl.abort();
  }, [id]);

  if (error) return <ErrorBox msg={error} />;
  if (!m) return <Loader text="Rolling the film…" />;

  return (
    <section className="page detail">
      <Link to="/search" className="back">← Back to search</Link>
      <div className="d-grid">
        <div className="poster3d">
          {hasPoster(m.Poster) ? <img src={m.Poster} alt={m.Title} /> : <div className="noposter big">🎬</div>}
        </div>
        <div>
          <h1>{m.Title}</h1>
          <p className="meta">{m.Year} • {m.Rated} • {m.Runtime}</p>
          <div className="genres">{(m.Genre || "").split(", ").map((g) => <span key={g}>{g}</span>)}</div>
          <p className="plot">{m.Plot}</p>
          <ul className="facts">
            <li><b>Director</b>{m.Director}</li>
            <li><b>Cast</b>{m.Actors}</li>
            <li><b>Language</b>{m.Language}</li>
            <li><b>Awards</b>{m.Awards}</li>
          </ul>

          <h3 className="sub">RATINGS</h3>
          {(m.Ratings || []).length === 0 && <p className="count">No ratings available.</p>}
          {(m.Ratings || []).map((r) => (
            <div className="rate" key={r.Source}>
              <span>{r.Source}</span>
              <div className="bar"><i style={{ width: ratingToPercent(r.Value) + "%" }} /></div>
              <b>{r.Value}</b>
            </div>
          ))}

          <button className="btn" onClick={() => toggle(m)}>
            {isFav(m.imdbID) ? "♥ Remove from favorites" : "♡ Add to favorites"}
          </button>
        </div>
      </div>
    </section>
  );
}
