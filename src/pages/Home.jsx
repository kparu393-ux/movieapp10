import { Link } from "react-router-dom";

const reel = ["Inception", "Interstellar", "Joker", "Avatar", "Parasite", "Dune", "Titanic", "Coco"];
const chips = ["Batman", "Avengers", "Harry Potter", "Star Wars", "Matrix", "Spider"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>FIND YOUR<br />NEXT <em>OBSESSION</em></h1>
          <p>Search millions of movies, see posters and ratings, and save your favorites. Results appear as you type.</p>
          <div className="row">
            <Link to="/search" className="btn">Search movies</Link>
            <Link to="/favorites" className="btn ghost">My favorites</Link>
          </div>
          <div className="chips">
            {chips.map((c) => <Link key={c} to={`/search?q=${c}`}>{c}</Link>)}
          </div>
        </div>

        {/* 3D rotating carousel of film frames */}
        <div className="scene">
          <div className="carousel">
            {reel.map((t, i) => (
              <Link to={`/search?q=${t}`} key={t} className="frame" style={{ "--i": i }}>
                <span>{t}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        {[["Live search", "Debounced, so it never spams the API"], ["Details", "Plot, cast, runtime and genre"], ["Ratings", "IMDb, Rotten Tomatoes, Metacritic"], ["Favorites", "Saved in your browser"]].map(([t, d]) => (
          <div className="stat" key={t}><h3>{t}</h3><p>{d}</p></div>
        ))}
      </section>
    </>
  );
}
