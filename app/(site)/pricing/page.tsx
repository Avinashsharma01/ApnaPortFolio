import { Intro } from "@/components/shared";
import { PricingCards } from "@/components/marketing";
import { pageMeta } from "@/lib/metadata";
export const metadata = pageMeta(
  "Student portfolio pricing",
  "Compare first-year portfolio plans, hosting, revisions and custom domain assistance.",
  "/pricing",
);
export default function Pricing() {
  return (
    <div className="wrap section">
      <Intro label="First-year pricing" title="Your budget. Your portfolio.">
        Every plan includes a mobile-friendly website, hosting and an ApnaPortFolio
        profile URL for the first year.
      </Intro>
      <PricingCards />
      <div className="info-block">
        <h2>Before you order</h2>
        <p>
          Choose a plan to prepare a local brief. The team will confirm the
          scope, revisions, renewal terms and any separate domain costs before
          accepting a real order.
        </p>
      </div>
    </div>
  );
}
