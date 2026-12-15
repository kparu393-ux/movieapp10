import { Link } from "react-router-dom";
import { useFavs } from "../FavContext.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { Message } from "../components/Status.jsx";

export default function Favorites() {
  const { favs, clear } = useFavs();
  return (
    <section className="page">
      <h2 className="title">YOUR FAVORITES</h2>
      {favs.length === 0 ? (
        <Message title="Nothing saved yet" text="Tap the heart on any movie to add it here.">
          <Link to="/search" className="btn">Find movies</Link>
        </Message>
      ) : (
        <>
          <p className="count">{favs.length} saved <button className="link" onClick={clear}>Clear all</button></p>
          <div className="grid">{favs.map((m) => <MovieCard key={m.imdbID} m={m} />)}</div>
        </>
      )}
    </section>
  );
}
