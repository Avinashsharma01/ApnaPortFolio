import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { site } from "@/data/site";

export function Action({
  href = "/get-started",
  children = "Get My Portfolio",
  secondary = false,
}: {
  href?: string;
  children?: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={`btn ${secondary ? "secondary" : "primary"}`} href={href}>
      {children}
      {secondary ? <ArrowUpRight size={17} /> : <ArrowRight size={17} />}
    </Link>
  );
}
export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="intro">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Footer() {
  const groups = [
    [
      "Product",
      [
        ["Templates", "/templates"],
        ["Pricing", "/pricing"],
        ["How it works", "/how-it-works"],
        ["Campus ambassadors", "/campus-ambassador"],
      ],
    ],
    [
      "Designs",
      [
        ["Architect", "/templates/architect"],
        ["Creative", "/templates/creative"],
        ["Executive", "/templates/executive"],
        ["Marketer", "/templates/marketer"],
        ["Scholar", "/templates/scholar"],
      ],
    ],
    [
      "Information",
      [
        ["Contact", "/contact"],
        ["Privacy policy", "/privacy"],
        ["Terms and conditions", "/terms"],
        ["Refund policy", "/refund-policy"],
      ],
    ],
  ] as const;
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Brand />
          <p>{site.tagline}</p>
          <a href={site.parent}>
            A product by <b>ApnaFoundry</b> ↗
          </a>
        </div>
        {groups.map(([name, items]) => (
          <div key={name}>
            <h3>{name}</h3>
            {items.map(([text, href]) => (
              <Link key={href} href={href}>
                {text}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="wrap copyright">© 2026 ApnaFoundry</div>
    </footer>
  );
}
