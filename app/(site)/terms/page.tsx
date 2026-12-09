import { Policy } from "@/components/policy";
import { policies } from "@/data/policies";
import { pageMeta } from "@/lib/metadata";
const policy = policies["terms"];
export const metadata = pageMeta(policy.title, policy.description, "/terms");
export default function PolicyPage() {
  return <Policy id="terms" />;
}
