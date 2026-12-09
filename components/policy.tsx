import Link from "next/link";
import { policies } from "@/data/policies";
import { Intro } from "./shared";
export function Policy({ id }: { id: keyof typeof policies }) {
  const p = policies[id];
  return (
    <article className="section wrap legal">
      <Intro label="Policy draft" title={p.title}>
        {p.description}
      </Intro>
      <p className="form-note">
        Draft requiring business-owner approval before commercial launch.
      </p>
      <div className="prose">
        {p.sections.map(([h, b]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{b}</p>
          </section>
        ))}
        <p>
          See the <Link href="/contact">contact page</Link> for available
          handoff details.
        </p>
      </div>
    </article>
  );
}
