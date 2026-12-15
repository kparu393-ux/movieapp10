// OMDb API helpers (https://www.omdbapi.com)
const KEY = import.meta.env.VITE_OMDB_KEY;
const BASE = "https://www.omdbapi.com/";

async function call(params, signal) {
  if (!KEY || KEY === "your_key_here") throw new Error("Missing OMDb API key. Add VITE_OMDB_KEY to your .env file");
  const url = `${BASE}?apikey=${KEY}&${new URLSearchParams(params)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Something went wrong");
  return data;
}

export const searchMovies = (title, page = 1, signal) =>
  call({ s: title, page, type: "movie" }, signal);

export const getMovie = (id, signal) => call({ i: id, plot: "full" }, signal);

// "8.8/10" | "87%" | "74/100"  ->  0-100 number
export const ratingToPercent = (v = "") => {
  if (v.includes("%")) return parseFloat(v);
  const [a, b] = v.split("/").map(parseFloat);
  return b ? Math.round((a / b) * 100) : 0;
};

export const hasPoster = (p) => p && p !== "N/A";
