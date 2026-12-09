import Link from "next/link";
import { Check, ArrowUpRight, Plus, Layers3 } from "lucide-react";
import { plans, price, site, steps } from "@/data/site";
import { faq } from "@/data/content";
import { MiniPortfolio } from "./mini-portfolio";
import type { Template } from "@/data/templates";
import { Action } from "./shared";

export function TemplateCard({ t }: { t: Template }) {
  return (
    <article className="template-card">
      <Link href={`/templates/${t.slug}`} className={`card-art art-${t.slug}`}>
        <span className="sr-only">{`${t.name} template details`}</span>
        <div className="card-window">
          <MiniPortfolio template={t} />
        </div>
      </Link>
      <div className="card-copy">
        <span className="mono">{t.audience}</span>
        <h3>
          <Link href={`/templates/${t.slug}`}>
            {t.name} <ArrowUpRight size={20} />
          </Link>
        </h3>
        <p>{t.description}</p>
        <div className="card-links">
          <Link href={`/preview/${t.slug}`}>
            Live preview <ArrowUpRight size={14} />
          </Link>
          <Link href={`/get-started?template=${t.slug}`}>Choose template</Link>
        </div>
      </div>
    </article>
  );
}
export function PricingCards() {
  return (
    <>
      <div className="pricing-grid">
        {plans.map((p) => (
          <article key={p.id} className={`plan ${p.id}`}>
            <div className="plan-label">
              <h3>{p.name}</h3>
              {p.id === "professional" && <span>Recommended</span>}
            </div>
            <p>{p.description}</p>
            <div className="price">
              {price(p.price)}
              <small> / first year</small>
            </div>
            <Action
              href={`/get-started?plan=${p.id}`}
              secondary={p.id !== "professional"}
            >
              Choose {p.name}
            </Action>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={15} />
                  {f}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="fineprint">
        Custom domain registration is charged separately. {site.renewal}{" "}
        {site.apnaCardStatus}
      </p>
    </>
  );
}
export function Process() {
  return (
    <ol className="process">
      {steps.map(([title, body], i) => (
        <li key={title}>
          <span className="step-index">0{i + 1}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}
export function Faq() {
  return (
    <div className="faq">
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="wrap">
        <Layers3 size={35} />
        <h2>Your next opportunity deserves a better first impression.</h2>
        <p>
          Turn your education, skills and achievements into a professional
          website that is uniquely yours.
        </p>
        <div className="actions">
          <Action />
          <Action secondary href="/templates">
            Explore Portfolio Designs
          </Action>
        </div>
      </div>
    </section>
  );
}
