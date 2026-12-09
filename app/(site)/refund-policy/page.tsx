import { Policy } from "@/components/policy";
import { policies } from "@/data/policies";
import { pageMeta } from "@/lib/metadata";
const policy = policies["refund-policy"];
export const metadata = pageMeta(
  policy.title,
  policy.description,
  "/refund-policy",
);
export default function PolicyPage() {
  return <Policy id="refund-policy" />;
}
