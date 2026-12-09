import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  PenTool,
  Landmark,
  Megaphone,
  BriefcaseBusiness,
  BadgeIndianRupee,
  CodeXml,
  Globe2,
  FileText,
  Check,
  Minus,
  LayoutGrid,
  Ruler,
  Camera,
  BookOpen,
  HardHat,
  Scale,
  ChartNoAxesColumnIncreasing,
  Shirt,
  Sofa,
  Newspaper,
  Link2,
  PanelsTopLeft,
  Download,
  QrCode,
  ChevronDown,
} from "lucide-react";
import { categories } from "@/data/content";
import { plans, price, site } from "@/data/site";
import { templates } from "@/data/templates";
import { pageMeta } from "@/lib/metadata";
import { Spotlight } from "@/components/spotlight";
import { Action } from "@/components/shared";
import {
  PricingCards,
  Process,
  TemplateCard,
  FinalCTA,
  Faq,
} from "@/components/marketing";

export const metadata = pageMeta(
  "Portfolio websites for students in India",
  "Get a done-for-you personal website for your projects, education and skills. Explore five live student portfolio designs and first-year plans.",
  "/",
);
const icons = [
  Ruler,
  PenTool,
  Megaphone,
  BriefcaseBusiness,
  Sofa,
  Shirt,
  Camera,
  Newspaper,
  Scale,
  ChartNoAxesColumnIncreasing,
  HardHat,
  GraduationCap,
];
const audienceLinks = [
  ["Architecture", Ruler, "Architecture"],
  ["Design", PenTool, "Design"],
  ["Business", BriefcaseBusiness, "Business"],
  ["Marketing", Megaphone, "Marketing"],
  ["Academics", GraduationCap, "Academic"],
] as const;
function Category({ index }: { index: number }) {
  const [name, use, slug] = categories[index],
    Icon = icons[index];
  return (
    <Link className="category" href={`/templates/${slug}`}>
      <Icon size={23} />
      <h3>{name}</h3>
      <p>{use}</p>
      <span>
        Explore design <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-label">
              <span /> STUDENT PORTFOLIO STUDIO
            </div>
            <h1>
              Your talent
              <br />
              deserves more
              <br />
              than a <em>PDF resume.</em>
            </h1>
            <p>
              Get a beautiful personal portfolio website that showcases your
              skills, achievements and ambitions. No coding, no designing, no
              hassle.
            </p>
            <div className="actions">
              <Action />
              <Link className="btn secondary" href="/templates">
                <LayoutGrid size={16} />
                Explore Templates
              </Link>
            </div>
            <div className="hero-facts">
              <span>
                <CodeXml />
                No coding required
              </span>
              <span>
                <GraduationCap />
                Built for students
              </span>
              <span>
                <BadgeIndianRupee />
                From {price(plans[0].price)}
              </span>
            </div>
          </div>
          <Spotlight />
        </div>
      </section>
      <div className="audience-strip">
        <div className="wrap">
          <span className="mono">Made for</span>
          {audienceLinks.map(([label, Icon, q]) => (
            <Link key={label} href={`/templates?category=${q}`}>
              <Icon />
              {label}
            </Link>
          ))}
          <Link className="more" href="#who-its-for">
            + more
          </Link>
        </div>
      </div>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Resume vs portfolio</span>
            <h2>
              Don’t just tell them what you can do.
              <br />
              <em>Show them.</em>
            </h2>
          </div>
        </div>
        <div className="comparison">
          <article>
            <div className="compare-title">
              <FileText />
              <h3>Traditional resume</h3>
            </div>
            <ul>
              {[
                "Static information on a page",
                "Limited room to present projects",
                "Few ways to express your personal brand",
                "Difficult to showcase visual work",
              ].map((s) => (
                <li key={s}>
                  <Minus />
                  {s}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <div className="compare-title">
              <PanelsTopLeft />
              <h3>Your ApnaPortFolio website</h3>
            </div>
            <ul>
              {[
                "A personal website you can share",
                "Interactive project showcases",
                "A professional digital identity",
                "Resume and certificate integration",
                "Accessible from any device",
              ].map((s) => (
                <li key={s}>
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <section className="section soft" id="who-its-for">
        <div className="wrap">
          <span className="eyebrow">Who it’s for</span>
          <div className="section-head">
            <h2>Bring your field into focus.</h2>
          </div>
          <div className="category-grid">
            {categories.slice(0, 4).map(([name], i) => (
              <Category key={name} index={i} />
            ))}
          </div>
          <details className="disciplines">
            <summary>
              Explore more disciplines <ChevronDown size={15} />
            </summary>
            <div className="category-grid">
              {categories.slice(4).map(([name], i) => (
                <Category key={name} index={i + 4} />
              ))}
            </div>
          </details>
        </div>
      </section>
      <section className="section wrap">
        <span className="eyebrow">Template collection</span>
        <div className="section-head">
          <h2>A portfolio for every ambition.</h2>
          <Link className="text-link" href="/templates">
            Explore all templates <ArrowRight size={16} />
          </Link>
        </div>
        <div className="template-grid">
          {templates.map((t) => (
            <TemplateCard t={t} key={t.slug} />
          ))}
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <span className="eyebrow">Inside your portfolio</span>
          <div className="section-head">
            <h2>Your work, all in one place.</h2>
          </div>
          <div className="features">
            {(
              [
                [
                  Globe2,
                  "Your website",
                  "A mobile-friendly personal site with hosting, publishing and your own shareable ApnaPortFolio URL.",
                ],
                [
                  PanelsTopLeft,
                  "Project showcase",
                  "Pair your finished work with the brief, the process and the outcome.",
                ],
                [
                  BookOpen,
                  "Your experience",
                  "Connect education, internships, skills and certifications in a readable timeline.",
                ],
                [
                  Download,
                  "Resume download",
                  "Give visitors a copy of your resume to take away.",
                ],
                [
                  Link2,
                  "Professional links",
                  "Connect your portfolio to the professional profiles you already use.",
                ],
                [
                  QrCode,
                  "Portfolio QR code",
                  "Share your work in person with Professional and Premium.",
                ],
              ] as const
            ).map(([FeatureIcon, title, copy]) => {
              return (
                <article key={title}>
                  <FeatureIcon />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  {title === "Project showcase" && (
                    <Link
                      className="feature-project"
                      href="/preview/architect#work"
                    >
                      <Image
                        src="/images/reading-room.webp"
                        alt=""
                        width={180}
                        height={96}
                      />
                      <span>
                        A Room for Reading <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  )}
                  {title === "Resume download" && (
                    <a
                      className="text-link feature-example"
                      href="/demos/arjun-mehta-resume.pdf"
                      download
                    >
                      Download demo resume <Download size={14} />
                    </a>
                  )}
                  {title === "Portfolio QR code" && (
                    <Image
                      src="/images/portfolio-qr.png"
                      alt="Example portfolio QR code"
                      width={70}
                      height={70}
                    />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <span className="eyebrow">How it works</span>
        <div className="section-head">
          <h2>
            You bring the story.
            <br />
            We build the website.
          </h2>
          <Link className="text-link" href="/how-it-works">
            See the process <ArrowRight size={16} />
          </Link>
        </div>
        <Process />
      </section>
      <section className="identity section">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Your digital identity</span>
            <h2>One link to your work.</h2>
            <p>
              Add it to your LinkedIn profile, resume, internship applications
              and email signature. Share it in freelance proposals or at your
              next networking event.
            </p>
          </div>
          <Link className="identity-card" href="/ananya-sharma">
            <Image
              src="/images/portfolio-qr.png"
              width={102}
              height={102}
              alt="QR code for Ananya’s demo portfolio"
            />
            <span>
              <small>DEMO PORTFOLIO</small>
              <b>
                Ananya Sharma <ArrowUpRight size={18} />
              </b>
              <span>{new URL(site.origin).host}/ananya-sharma</span>
            </span>
          </Link>
        </div>
      </section>
      <section className="section wrap">
        <span className="eyebrow">First-year pricing</span>
        <div className="section-head">
          <h2>Choose your starting point.</h2>
          <Link className="text-link" href="/pricing">
            Plan details <ArrowRight size={16} />
          </Link>
        </div>
        <PricingCards />
      </section>
      <section className="campus">
        <div className="wrap split">
          <div>
            <span className="eyebrow">
              <Landmark size={15} />
              Campus ambassadors
            </span>
            <h2>Earn while helping your classmates stand out.</h2>
            <p>
              Introduce ApnaPortFolio at your college, build communication and
              marketing skills, and earn commission on eligible successful
              referrals. Get access to promotional resources.
            </p>
          </div>
          <Action href="/campus-ambassador" secondary>
            Become a Campus Ambassador
          </Action>
        </div>
      </section>
      <section className="section wrap faq-layout">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2>Good questions.</h2>
          <Link className="text-link" href="/contact">
            Contact ApnaPortFolio <ArrowUpRight size={15} />
          </Link>
        </div>
        <Faq />
      </section>
      <FinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "ApnaPortFolio student portfolio websites",
            url: site.origin,
            areaServed: "IN",
            provider: {
              "@type": "Organization",
              name: site.company,
              url: site.parent,
            },
          }),
        }}
      />
    </>
  );
}
