import { Intro, Action } from "@/components/shared";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
export const metadata = pageMeta(
  "Contact ApnaPortFolio",
  "Find the available contact handoff for ApnaPortFolio portfolio briefs and campus ambassador applications.",
  "/contact",
);
export default function Contact() {
  return (
    <div className="wrap section">
      <Intro label="Contact" title="Talk to ApnaPortFolio.">
        ApnaPortFolio is a product by ApnaFoundry.
      </Intro>
      <div className="prose contact-box">
        <h2>Portfolio and campus enquiries</h2>
        {site.contactEmail ? (
          <p>
            Email{" "}
            <a href={"mailto:" + site.contactEmail}>{site.contactEmail}</a> to
            confirm your next step.
          </p>
        ) : (
          <p>
            A direct ApnaPortFolio contact channel is awaiting confirmation. For
            now, download your portfolio brief or campus application and keep it
            with your supporting files.
          </p>
        )}
        <p>
          Visit the parent company at <a href={site.parent}>ApnaFoundry ↗</a>.
        </p>
        <div className="actions">
          <Action href="/get-started">Prepare a portfolio brief</Action>
          <Action secondary href="/campus-ambassador">
            Campus program
          </Action>
        </div>
      </div>
    </div>
  );
}
