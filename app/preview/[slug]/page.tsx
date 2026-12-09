import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { templates, templateBySlug } from "@/data/templates";
import {
  ArchitectDemo,
  CreativeDemo,
  ExecutiveDemo,
  MarketerDemo,
  ScholarDemo,
} from "@/components/demos";
import { pageMeta } from "@/lib/metadata";
import "./demo.css";
type Props = { params: Promise<{ slug: string }> };
const designs = {
  architect: ArchitectDemo,
  creative: CreativeDemo,
  executive: ExecutiveDemo,
  marketer: MarketerDemo,
  scholar: ScholarDemo,
};
export function generateStaticParams() {
  return templates.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const t = templateBySlug((await params).slug);
  if (!t) notFound();
  return pageMeta(
    t.person + " · " + t.name + " demo",
    "Explore a fictional " +
      t.audience +
      " portfolio using the " +
      t.name +
      " template.",
    "/preview/" + t.slug,
  );
}
export default async function Preview({ params }: Props) {
  const t = templateBySlug((await params).slug);
  if (!t) notFound();
  const Demo = designs[t.slug];
  return (
    <>
      <a href="#profile" className="skip">
        Skip to portfolio
      </a>
      <div className="demo-ribbon">
        <Link href={`/templates/${t.slug}`}>
          <ArrowLeft size={14} />
          {t.name}
        </Link>
        <span>Demo portfolio · Fictional profile</span>
        <Link href={`/get-started?template=${t.slug}`}>
          Choose template <ArrowRight size={14} />
        </Link>
      </div>
      <main>
        <Demo t={t} />
      </main>
    </>
  );
}
