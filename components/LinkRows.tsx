import Link from "next/link";

/* A list of links, each with its name on the left and one line on the right. */
export default function LinkRows({ items }: { items: { title: string; body: string; href: string }[] }) {
  return (
    <ul className="mt-10 lg:mt-14">
      {items.map((item) => (
        <li key={item.href} className="border-t border-line-strong last:border-b">
          <Link href={item.href} className="index-row">
            <span className="display-sm">{item.title}</span>
            <span className="text-soft">{item.body}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
