export const Loader = ({ text = "Loading…" }) => (
  <div className="status"><div className="reel"><i /><i /><i /><i /></div><p>{text}</p></div>
);
export const ErrorBox = ({ msg }) => (
  <div className="status err"><h3>Something went wrong</h3><p>{msg}</p></div>
);
export const Message = ({ title, text, children }) => (
  <div className="status"><h3>{title}</h3><p>{text}</p>{children}</div>
);
