/** Heading whose words slide up one after another when its scene comes into view. */
export default function SplitHeading({ as: Tag = "h2", children }) {
  const words = String(children).split(" ");
  return (
    <Tag className="split">
      {words.map((word, i) => (
        <span key={i}>
          <span className="w">
            <span style={{ transitionDelay: `${i * 0.06}s` }}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
