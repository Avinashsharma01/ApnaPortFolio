import { Intro, Action } from "@/components/shared";
import { Process } from "@/components/marketing";
import { pageMeta } from "@/lib/metadata";
export const metadata = pageMeta(
  "How ApnaPortFolio works",
  "From your resume to a published student portfolio, see the four steps of our done-for-you service.",
  "/how-it-works",
);
export default function How() {
  return (
    <div className="wrap section">
      <Intro label="Our process" title="From your resume to your own website.">
        You supply the story and approve the result. Our team takes care of the
        design, setup and publishing.
      </Intro>
      <Process />
      <div className="info-block">
        <h2>What to prepare</h2>
        <p>
          A resume, a short introduction, education details and a few examples
          of your work are a good start. Include photos and certificates you
          have permission to publish.
        </p>
        <div className="actions">
          <Action />
          <Action secondary href="/templates">
            Explore Templates
          </Action>
        </div>
      </div>
    </div>
  );
}
