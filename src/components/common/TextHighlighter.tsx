type Props = {
  text: string;
  query: string;
};

export default function TextHighlighter({ text, query }: Props) {
  return (
    <span>
      {text.split(new RegExp(`(${query})`, "gi")).map((part, index) => (
        <span
          key={index}
          className={
            part.toLowerCase() === query.toLowerCase() ? "bg-amber-100" : ""
          }
        >
          {part}
        </span>
      ))}
    </span>
  );
}
