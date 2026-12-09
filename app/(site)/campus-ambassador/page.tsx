import { Intro } from "@/components/shared";
import { AmbassadorForm } from "@/components/ambassador-form";
import { pageMeta } from "@/lib/metadata";
export const metadata = pageMeta(
  "Campus ambassador program",
  "Learn about student referrals, promotional resources and preparing an ambassador application.",
  "/campus-ambassador",
);
export default function Campus() {
  return (
    <div className="wrap section intake-layout">
      <div>
        <Intro
          label="Campus ambassadors"
          title="Earn while helping your classmates stand out."
        >
          Introduce ApnaPortFolio to students in your college and build practical
          communication and marketing skills.
        </Intro>
        <div className="prose">
          <h2>How referrals work</h2>
          <p>
            Show classmates the demo portfolios and explain the service using
            promotional resources provided by the team. Commission applies to
            eligible successful referrals under agreed program terms.
          </p>
          <h2>Before you join</h2>
          <p>
            Eligibility, attribution, commission rates and payout terms must be
            confirmed before you promote the program. Participation carries no
            guarantee of earnings or employment.
          </p>
        </div>
      </div>
      <AmbassadorForm />
    </div>
  );
}
