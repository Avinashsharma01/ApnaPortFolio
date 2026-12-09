import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { templateBySlug, templates } from "@/data/templates";
import { MiniPortfolio } from "@/components/mini-portfolio";
import { Action } from "@/components/shared";
import { pageMeta } from "@/lib/metadata";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return templates.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = templateBySlug(slug);
  if (!t) notFound();
  return pageMeta(
    t.name + " portfolio template",
    t.description,
    "/templates/" + slug,
  );
}
export default async function Detail({ params }: Props) {
  const t = templateBySlug((await params).slug);
  if (!t) notFound();
  return (
    <div className="wrap section">
      <Link className="back" href="/templates">
        <ArrowLeft size={15} /> All templates
      </Link>
      <div className="split detail">
        <div>
          <span className="eyebrow">{t.audience}</span>
          <h1>{t.name}</h1>
          <p>{t.description}</p>
          <ul className="checklist">
            {t.highlights.map((s) => (
              <li key={s}>
                <Check size={16} />
                {s}
              </li>
            ))}
          </ul>
          <div className="actions">
            <Action href={`/get-started?template=${t.slug}`}>
              Choose Template
            </Action>
            <Action secondary href={`/preview/${t.slug}`}>
              Live Preview
            </Action>
          </div>
        </div>
        <Link
          className={`card-art detail-art art-${t.slug}`}
          href={`/preview/${t.slug}`}
        >
          <span className="sr-only">{`Open ${t.name} demo`}</span>
          <div className="card-window">
            <MiniPortfolio template={t} priority />
          </div>
        </Link>
      </div>
      <p className="fineprint">
        The live preview features {t.person}, a fictional demonstration profile.
        Final sections and personalization depend on your chosen plan.
      </p>
    </div>
  );
}
