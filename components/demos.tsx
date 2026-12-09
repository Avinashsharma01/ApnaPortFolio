import Image from "next/image";
import { ArrowDown, Asterisk, BookOpen, Download } from "lucide-react";
import { projects } from "@/data/profiles";
import type { Template } from "@/data/templates";
function DemoNav({ t, links }: { t: Template; links: string[][] }) {
  return (
    <nav className="demo-nav" aria-label="Portfolio navigation">
      <a href="#profile">{t.person}</a>
      <div>
        {links.map(([label, id]) => (
          <a href={"#" + id} key={id}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
function LocationLine({ t }: { t: Template }) {
  return (
    <span className="mono">
      {t.profession}　/　{t.place}
    </span>
  );
}
export function ArchitectDemo({ t }: { t: Template }) {
  return (
    <div className="demo architect">
      <div className="demo-wrap">
        <DemoNav
          t={t}
          links={[
            ["Projects", "work"],
            ["About", "about"],
          ]}
        />
        <header id="profile" className="arch-head">
          <LocationLine t={t} />
          <h1>{t.person}.</h1>
          <p>
            I design spaces around the light, materials and daily rituals that
            give them character.
          </p>
        </header>
        <section
          id="work"
          className="arch-projects"
          aria-label="Architectural projects"
        >
          {projects.architect.map((p, i) => (
            <article key={p.name}>
              <Image
                src={"/images/" + p.image}
                width={1200}
                height={780}
                alt={p.alt}
                preload={i === 0}
                sizes="(max-width: 1100px) 90vw, 1100px"
              />
              <div className="project-caption">
                <span className="mono">
                  0{i + 1} / {p.kind}
                </span>
                <h2>{p.name}</h2>
              </div>
              <div className="project-process">
                {[
                  ["Brief", p.brief],
                  ["Design process", p.process],
                  ["Concept", p.result],
                ].map(([k, v]) => (
                  <div key={k}>
                    <h3>{k}</h3>
                    <p>{v}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
        <section className="demo-about" id="about">
          <h2>Studio notes</h2>
          <p>
            I’m Ananya, an architecture student in Ahmedabad. My studio work
            explores how a building can be generous with shade, air and small
            moments of privacy.
          </p>
        </section>
      </div>
    </div>
  );
}
export function CreativeDemo({ t }: { t: Template }) {
  return (
    <div className="demo creative">
      <div className="demo-wrap">
        <DemoNav
          t={t}
          links={[
            ["Work", "work"],
            ["Bio", "about"],
          ]}
        />
        <header id="profile">
          <LocationLine t={t} />
          <h1>
            Visual <i>Diary.</i>
          </h1>
          <p>
            Riya Sen’s collection of paper experiments, graphic identities and
            typographic play.
          </p>
        </header>
        <section
          id="work"
          className="work-wall"
          aria-label="Selected design projects"
        >
          {projects.creative.map(([name, kind, desc], i) => (
            <article key={name}>
              {i === 0 ? (
                <Image
                  src="/images/paper-bloom.webp"
                  width={900}
                  height={900}
                  sizes="(max-width: 700px) 90vw, 600px"
                  alt="An orange paper bloom with sharp folded petals on pink"
                  preload
                />
              ) : (
                <div
                  className="type-poster"
                  aria-label="Type Assembly letterpress poster"
                >
                  TYPE
                  <br />
                  <i>ASSEMBLY</i>
                  <Asterisk />
                </div>
              )}
              <div className="creative-note">
                <span className="mono">{kind}</span>
                <h2>{name}</h2>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="about" className="demo-about">
          <h2>About Riya</h2>
          <p>
            I’m a Mumbai-based visual design student working between paper, type
            and image. My process starts with a sketchbook and a pair of
            scissors.
          </p>
        </section>
      </div>
    </div>
  );
}
export function ExecutiveDemo({ t }: { t: Template }) {
  return (
    <div className="demo executive">
      <div className="demo-wrap">
        <DemoNav
          t={t}
          links={[
            ["Cases", "work"],
            ["Experience", "experience"],
            ["Resume", "resume"],
          ]}
        />
        <header id="profile">
          <LocationLine t={t} />
          <h1>
            Strategy
            <br />
            <i>in practice.</i>
          </h1>
          <p>
            I’m Arjun Mehta, an MBA student studying how small operational
            choices change a customer’s experience.
          </p>
        </header>
        <div className="business-grid">
          <section id="work">
            <span className="mono">Field case / 01</span>
            <h2>The campus refill study</h2>
            {projects.executive.map(([k, v]) => (
              <div key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </div>
            ))}
          </section>
          <aside id="experience">
            <span className="mono">Experience & leadership</span>
            <h3>Operations internship</h3>
            <p>
              2025 · Mapped inventory handoffs and drafted a weekly stock review
              for a neighbourhood retail team.
            </p>
            <h3>Student enterprise lead</h3>
            <p>
              2024 · Coordinated volunteers and vendor schedules for a college
              makers’ market.
            </p>
            <div id="resume">
              <a
                className="demo-download"
                href="/demos/arjun-mehta-resume.pdf"
                download
              >
                <Download size={16} /> Download resume
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
export function MarketerDemo({ t }: { t: Template }) {
  return (
    <div className="demo marketer">
      <div className="demo-wrap">
        <DemoNav
          t={t}
          links={[
            ["Campaign", "work"],
            ["Results", "results"],
            ["Toolkit", "toolkit"],
          ]}
        />
        <header id="profile">
          <LocationLine t={t} />
          <h1>
            Ideas that
            <br />
            travel.
            <Asterisk aria-hidden="true" />
          </h1>
          <p>
            Mira Nair’s campaign playbook for building a message, choosing a
            channel and learning from a test.
          </p>
        </header>
        <section id="work" className="campaign">
          <span className="mono">Campus campaign / concept study</span>
          <h2>Second Read</h2>
          <div className="campaign-grid">
            {projects.marketer.map(([k, v]) => (
              <article key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="results" className="demo-about">
          <h2>Illustrative results</h2>
          <p>
            Fictional campaign metrics for this demo. Of 120 example
            landing-page visits, 24 resulted in a swap registration, a 20%
            conversion rate.
          </p>
        </section>
        <section id="toolkit" className="demo-about">
          <h2>Campaign toolkit</h2>
          <p>
            Audience interviewing, copywriting, channel planning and basic
            conversion analysis. Professional learning resources include{" "}
            <a href="https://skillshop.withgoogle.com/">Google Skillshop</a> and{" "}
            <a href="https://academy.hubspot.com/">HubSpot Academy</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
export function ScholarDemo({ t }: { t: Template }) {
  return (
    <div className="demo scholar">
      <div className="demo-wrap">
        <DemoNav
          t={t}
          links={[
            ["Research", "work"],
            ["Education", "education"],
            ["Fieldwork", "fieldwork"],
          ]}
        />
        <div className="notebook">
          <header id="profile">
            <BookOpen size={34} />
            <h1>
              Notes from
              <br />
              <i>the field.</i>
            </h1>
            <LocationLine t={t} />
            <p>
              I’m Kabir Rao. I study the everyday economics of moving, buying
              and learning in a city.
            </p>
            <a href="#work">
              Browse research <ArrowDown size={16} />
            </a>
          </header>
          <div>
            <section id="work">
              <span className="mono">Research notebook</span>
              {projects.scholar.map(([k, v]) => (
                <article key={k}>
                  <h2>{k}</h2>
                  <p>{v}</p>
                </article>
              ))}
            </section>
            <section id="education">
              <h2>Education & certificates</h2>
              <p>
                BA Economics, 2023–2026. Coursework in urban economics,
                statistics and research methods. Certificate project in
                introductory data visualization.
              </p>
            </section>
            <section id="fieldwork">
              <h2>Fieldwork & skills</h2>
              <p>
                As a research intern in 2025, I piloted survey questions and
                cleaned travel diaries. A student research presentation brought
                together my skills in interviewing, spreadsheets and visual
                explanation.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
