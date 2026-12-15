const items = [
  ["Third-party API", "Movie data comes from the OMDb API using fetch."],
  ["Debouncing", "The search waits 500 ms after you stop typing before calling the API."],
  ["Search optimization", "Old requests are cancelled with AbortController, so stale results never show."],
  ["Pagination", "OMDb returns 10 results per page; the pager jumps between them."],
];

export default function About() {
  return (
    <section className="page">
      <h2 className="title">HOW IT WORKS</h2>
      <div className="stage"><div className="clap"><div className="top" /><div className="bot">ACTION</div></div></div>
      <div className="stats">
        {items.map(([t, d]) => <div className="stat" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
