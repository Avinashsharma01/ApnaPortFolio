import { Suspense } from "react";
import { pageMeta } from "@/lib/metadata";
import { Intro } from "@/components/shared";
import { Gallery } from "@/components/gallery";
export const metadata = pageMeta(
  "Portfolio template collection",
  "Browse five student portfolio designs for architecture, design, business, marketing and academic work.",
  "/templates",
);
type Query = Promise<{ category?: string | string[] }>;
async function FilteredGallery({ query }: { query: Query }) {
  const { category } = await query;
  return (
    <Gallery requested={typeof category === "string" ? category : undefined} />
  );
}
export default function Templates({ searchParams }: { searchParams: Query }) {
  return (
    <div className="wrap section">
      <Intro label="Design collection" title="A portfolio for every ambition.">
        Explore the live portfolios. Choose a starting point for your own work.
      </Intro>
      <Suspense fallback={<Gallery />}>
        <FilteredGallery query={searchParams} />
      </Suspense>
    </div>
  );
}
