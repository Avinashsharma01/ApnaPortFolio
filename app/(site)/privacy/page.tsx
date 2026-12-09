import { Policy } from "@/components/policy";
import { policies } from "@/data/policies";
import { pageMeta } from "@/lib/metadata";
const policy = policies["privacy"];
export const metadata = pageMeta(policy.title, policy.description, "/privacy");
export default function PolicyPage() {
  return <Policy id="privacy" />;
}
