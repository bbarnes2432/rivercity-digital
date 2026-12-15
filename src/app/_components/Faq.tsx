import Link from "next/link";

/* `link` turns the first match of its label inside the answer into a link;
   the plain-text answer still goes into the FAQPage schema. */
export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };
type Item = FaqItem;

/** FAQPage schema for exactly the items shown. Answers are plain text. */
export function faqLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

function Answer({ item }: { item: Item }) {
  const at = item.link ? item.a.indexOf(item.link.label) : -1;
  if (!item.link || at < 0) return <>{item.a}</>;
  return (
    <>
      {item.a.slice(0, at)}
      <Link href={item.link.href}>{item.link.label}</Link>
      {item.a.slice(at + item.link.label.length)}
    </>
  );
}

type Props = {
  items: Item[];
  className?: string;
};

export default function Faq({ items, className }: Props) {
  return (
    <div className={`rcd-faq${className ? " " + className : ""}`}>
      {items.map((item, i) => (
        <details className="rcd-faq-item" key={i}>
          <summary>
            <h3 className="rcd-faq-q">{item.q}</h3>
            <span className="rcd-faq-icon" aria-hidden="true" />
          </summary>
          <div className="rcd-faq-a"><p><Answer item={item} /></p></div>
        </details>
      ))}
    </div>
  );
}
