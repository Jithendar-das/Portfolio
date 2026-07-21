export default function Eyebrow({ n, text }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-num">{n}</span>
      <span className="eyebrow-text">{text}</span>
      <span className="eyebrow-line" />
    </div>
  );
}
