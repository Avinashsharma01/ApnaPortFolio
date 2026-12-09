import { Suspense } from "react";
import { Onboarding } from "@/components/onboarding";
import { pageMeta } from "@/lib/metadata";
export const metadata = pageMeta(
  "Prepare your portfolio brief",
  "Select a design and plan, collect your information and download a private portfolio brief.",
  "/get-started",
);
export default function GetStarted() {
  return (
    <div className="wrap section">
      <Suspense fallback={<p>Loading your portfolio brief…</p>}>
        <Onboarding />
      </Suspense>
    </div>
  );
}
