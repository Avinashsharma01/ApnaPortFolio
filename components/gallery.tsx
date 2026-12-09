import Link from "next/link";
import { templates } from "@/data/templates";
import { TemplateCard } from "./marketing";
export function Gallery({ requested }: { requested?: string }) {
  const category = templates.some((t) => t.category === requested)
    ? requested
    : "All";
  const matches = templates.filter(
    (t) => category === "All" || t.category === category,
  );
  return (
    <>
      <nav className="filters" aria-label="Filter by profession">
        {["All", ...templates.map((t) => t.category)].map((c) => (
          <Link
            key={c}
            scroll={false}
            href={c === "All" ? "/templates" : `/templates?category=${c}`}
            aria-current={c === category ? "true" : undefined}
          >
            {c === "All" ? "All designs" : c}
          </Link>
        ))}
      </nav>
      <p className="result-count" aria-live="polite">
        {matches.length} {matches.length === 1 ? "design" : "designs"}
      </p>
      <div className="template-grid">
        {matches.map((t) => (
          <TemplateCard key={t.slug} t={t} />
        ))}
      </div>
    </>
  );
}
