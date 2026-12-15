import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../api.js";
import { useDebounce } from "../hooks.js";
import MovieCard from "../components/MovieCard.jsx";
import { Loader, ErrorBox, Message } from "../components/Status.jsx";

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [text, setText] = useState(params.get("q") || "");
  const page = Number(params.get("page")) || 1;
  const query = useDebounce(text.trim(), 500);

  const [movies, setMovies] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // keep URL in sync with the debounced query (reset to page 1 on new query)
  useEffect(() => {
    if (query !== (params.get("q") || "")) setParams(query ? { q: query } : {});
  }, [query]);

  useEffect(() => {
    const q = params.get("q");
    if (!q || q.length < 2) { setMovies([]); setTotal(0); setError(""); return; }
    const ctrl = new AbortController();
    setLoading(true); setError("");
    searchMovies(q, page, ctrl.signal)
      .then((d) => { setMovies(d.Search); setTotal(Number(d.totalResults)); })
      .catch((e) => { if (e.name !== "AbortError") { setMovies([]); setTotal(0); setError(e.message); } })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [params]);

  const pages = Math.ceil(total / 10);
  const go = (p) => { setParams({ q: params.get("q"), page: p }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);

  return (
    <section className="page">
      <h2 className="title">SEARCH MOVIES</h2>
      <input className="search" autoFocus placeholder="Type a movie title…" value={text} onChange={(e) => setText(e.target.value)} />
      {total > 0 && <p className="count">{total.toLocaleString()} results for “{params.get("q")}”</p>}

      {loading ? <Loader text="Searching the archive…" />
        : error ? <ErrorBox msg={error} />
        : !params.get("q") ? <Message title="Start typing" text="Enter at least 2 letters to search." />
        : movies.length === 0 ? <Message title="No movies found" text="Try a different title." />
        : <div className="grid">{movies.map((m) => <MovieCard key={m.imdbID} m={m} />)}</div>}

      {pages > 1 && !loading && (
        <div className="pager">
          <button disabled={page === 1} onClick={() => go(page - 1)}>‹ Prev</button>
          {nums.map((n) => <button key={n} className={n === page ? "cur" : ""} onClick={() => go(n)}>{n}</button>)}
          <button disabled={page === pages} onClick={() => go(page + 1)}>Next ›</button>
        </div>
      )}
    </section>
  );
}
