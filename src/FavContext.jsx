import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext();
export const useFavs = () => useContext(Ctx);

export function FavProvider({ children }) {
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem("reelrush-favs")) || []; }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem("reelrush-favs", JSON.stringify(favs)), [favs]);

  const isFav = (id) => favs.some((m) => m.imdbID === id);
  const toggle = (m) =>
    setFavs((f) =>
      f.some((x) => x.imdbID === m.imdbID)
        ? f.filter((x) => x.imdbID !== m.imdbID)
        : [...f, { imdbID: m.imdbID, Title: m.Title, Year: m.Year, Poster: m.Poster }]
    );
  const clear = () => setFavs([]);

  return <Ctx.Provider value={{ favs, isFav, toggle, clear }}>{children}</Ctx.Provider>;
}
