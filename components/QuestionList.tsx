/* Questions that open one by one, with no script needed. */
export default function QuestionList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b border-line-strong">
      {items.map((item) => (
        <details key={item.q} className="question border-t border-line-strong">
          <summary>{item.q}</summary>
          <p className="max-w-[60ch] pb-6 text-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
