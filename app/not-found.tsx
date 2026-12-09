import Link from "next/link";
import { Brand } from "@/components/brand";
export default function NotFound() {
  return (
    <main className="wrap section">
      <Brand />
      <div className="info-block">
        <span className="eyebrow">404</span>
        <h1>Page not found.</h1>
        <p>
          This page may have moved. Browse the collection to find a portfolio
          design.
        </p>
        <div className="actions">
          <Link href="/templates" className="btn primary">
            Explore Templates
          </Link>
          <Link className="btn secondary" href="/">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
