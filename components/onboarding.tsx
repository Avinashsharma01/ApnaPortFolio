"use client";
import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Download, FileText } from "lucide-react";
import { plans, price, site } from "@/data/site";
import { templates } from "@/data/templates";
import { documentFields, personalFields, portfolioFields } from "@/data/intake";
import { downloadText } from "@/lib/download";

const stages = [
  "Personal information",
  "Portfolio selection",
  "Portfolio information",
  "Supporting documents",
  "Review your brief",
  "Your brief is ready",
];
type Entries = Record<string, string>;
function readChoice(key: string) {
  try {
    return sessionStorage.getItem("apnafolio-" + key);
  } catch {
    return null;
  }
}
function rememberChoice(key: string, value: string) {
  try {
    sessionStorage.setItem("apnafolio-" + key, value);
  } catch {
    /* URL still keeps the selection. */
  }
}
function accepted(file: File, accept: string) {
  return accept
    .split(",")
    .some((rule) =>
      rule === "image/*"
        ? file.type.startsWith("image/")
        : file.name.toLowerCase().endsWith(rule),
    );
}
export function Onboarding() {
  const params = useSearchParams();
  const [step, setStep] = useState(0),
    [fields, setFields] = useState<Entries>({});
  const [files, setFiles] = useState<Record<string, File[]>>({});
  const [consent, setConsent] = useState(false),
    [message, setMessage] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const plan = plans.find((p) => p.id === params.get("plan")) ?? plans[0];
  const template =
    templates.find((t) => t.slug === params.get("template")) ?? templates[0];
  function update(id: string, value: string) {
    setFields((previous) => ({ ...previous, [id]: value }));
  }
  function go(index: number) {
    setStep(index);
    setMessage("");
    requestAnimationFrame(() => title.current?.focus());
  }
  function selection(key: "plan" | "template", value: string) {
    rememberChoice(key, value);
    const url = new URL(window.location.href);
    url.searchParams.set(key, value);
    window.history.replaceState(null, "", url);
  }
  function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 0) {
      const p =
        plans.find(
          (item) => item.id === (params.get("plan") || readChoice("plan")),
        ) ?? plan;
      const t =
        templates.find(
          (item) =>
            item.slug === (params.get("template") || readChoice("template")),
        ) ?? template;
      selection("plan", p.id);
      selection("template", t.slug);
    }
    if (step === 2 && fields.social?.trim()) {
      const valid = fields.social
        .trim()
        .split(/\n/)
        .every((line) => {
          try {
            return new URL(line.trim()).protocol === "https:";
          } catch {
            return false;
          }
        });
      if (!valid) {
        setMessage("Enter one complete https:// link per line.");
        document.getElementById("social")?.focus();
        return;
      }
    }
    go(step + 1);
  }
  const review = [
    ...personalFields.map((f) => [f.label, fields[f.id]]),
    ["Template", template.name],
    ["Plan", plan.name + " · " + price(plan.price) + " / first year"],
    ["Preferred username", fields.username],
    ...portfolioFields.map((f) => [f.label, fields[f.id]]),
    ...documentFields.map((f) => [
      f.label,
      (files[f.id] || []).map((file) => file.name).join(", "),
    ]),
  ];
  function download() {
    downloadText(
      "apnafolio-portfolio-brief.txt",
      [
        "APNAFOLIO — PORTFOLIO BRIEF",
        "Prepared locally. No order submitted. Documents are listed by filename only.",
        "",
        ...review.map(([k, v]) => k + " — " + (v || "Not provided")),
        "",
        "Privacy consent confirmed.",
        site.renewal,
      ].join("\n"),
    );
  }
  return (
    <div className="intake-layout">
      <aside className="intake-aside">
        <span className="eyebrow">Get my portfolio</span>
        <h1>Your portfolio brief.</h1>
        <p>
          Gather your details in one place. Your personal information and
          documents stay in this tab.
        </p>
        <ol>
          {stages.map((s, i) => (
            <li aria-current={step === i ? "step" : undefined} key={s}>
              <span>{i < step ? <Check size={13} /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </aside>
      <div className="intake-panel">
        <span className="mono">Step {step + 1} of 6</span>
        <h2 ref={title} tabIndex={-1}>
          {stages[step]}
        </h2>
        {step < 5 ? (
          <form key={step} onSubmit={next} method="post">
            {step === 0 &&
              personalFields.map((f) => (
                <label key={f.id} htmlFor={f.id}>
                  {f.label}
                  {!f.required && " (optional)"}
                  <input
                    id={f.id}
                    type={f.type}
                    required={f.required}
                    autoComplete={"auto" in f ? f.auto : "off"}
                    value={fields[f.id] || ""}
                    pattern={
                      f.id === "phone"
                        ? String.raw`\+?[0-9](?:[\s\-\(\)]*[0-9]){6,14}`
                        : f.type === "text"
                          ? ".*\\S.*"
                          : undefined
                    }
                    onChange={(e) => update(f.id, e.target.value)}
                  />
                </label>
              ))}
            {step === 1 && (
              <>
                <label>
                  Selected template
                  <select
                    value={template.slug}
                    onChange={(e) => selection("template", e.target.value)}
                  >
                    {templates.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.name} — {t.category}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Selected pricing plan
                  <select
                    value={plan.id}
                    onChange={(e) => selection("plan", e.target.value)}
                  >
                    {plans.map((p) => (
                      <option value={p.id} key={p.id}>
                        {p.name} — {price(p.price)} / first year
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Preferred portfolio username
                  <input
                    required
                    pattern="[a-z0-9]+(?:\x2d[a-z0-9]+)*"
                    title="Use lowercase letters and numbers separated by single hyphens."
                    value={fields.username || ""}
                    onChange={(e) => update("username", e.target.value)}
                  />
                  <small>
                    Use lowercase letters, numbers and single hyphens.
                    Availability is confirmed before publishing.
                  </small>
                </label>
                <p className="form-note">{site.renewal}</p>
              </>
            )}
            {step === 2 &&
              portfolioFields.map((f) => (
                <label key={f.id} htmlFor={f.id}>
                  {f.label}
                  {!f.required && " (optional)"}
                  <textarea
                    id={f.id}
                    required={f.required}
                    rows={f.id === "about" ? 4 : 2}
                    value={fields[f.id] || ""}
                    onChange={(e) => {
                      e.target.setCustomValidity("");
                      update(f.id, e.target.value);
                    }}
                    onBlur={(e) =>
                      e.target.setCustomValidity(
                        f.required && !e.target.value.trim()
                          ? "Enter a few words for this field."
                          : "",
                      )
                    }
                  />
                  {"hint" in f && <small>{f.hint}</small>}
                </label>
              ))}
            {step === 3 && (
              <>
                <p className="form-note">
                  All files are optional. The brief lists their names. Keep the
                  originals for the agreed handoff.
                </p>
                {documentFields.map((f) => (
                  <div className="file-field" key={f.id}>
                    <label>
                      {f.label}
                      <input
                        type="file"
                        accept={f.accept}
                        multiple={f.multiple}
                        onChange={(e) => {
                          const selected = Array.from(e.target.files || []);
                          if (
                            !selected.every((file) => accepted(file, f.accept))
                          ) {
                            setMessage(
                              "Choose a supported file for " +
                                f.label.toLowerCase() +
                                " (" +
                                f.accept +
                                ").",
                            );
                            e.target.value = "";
                            return;
                          }
                          setMessage("");
                          setFiles({ ...files, [f.id]: selected });
                        }}
                      />
                    </label>
                    {files[f.id]?.length > 0 && (
                      <div className="file-list">
                        {files[f.id].map((file, i) => (
                          <span key={i}>
                            <FileText size={13} />
                            {file.name}
                          </span>
                        ))}
                        <button
                          type="button"
                          onClick={(e) => {
                            setFiles({ ...files, [f.id]: [] });
                            const input = e.currentTarget
                              .closest(".file-field")
                              ?.querySelector("input");
                            if (input) input.value = "";
                          }}
                        >
                          Clear selection
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
            {step === 4 && (
              <>
                <dl className="review">
                  {review
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                </dl>
                <p className="form-note">
                  {site.renewal} This creates a local brief. No payment is due.
                </p>
                <label className="consent">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    I have read the{" "}
                    <Link href="/privacy" target="_blank">
                      draft privacy policy
                    </Link>{" "}
                    and consent to preparing this brief on my device.
                  </span>
                </label>
              </>
            )}
            {message && (
              <p className="form-error" role="alert">
                {message}
              </p>
            )}
            <div className="form-actions">
              {step > 0 && (
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => go(step - 1)}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
              )}
              <button className="btn primary" type="submit">
                {step === 4 ? "Prepare my brief" : "Continue"}
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        ) : (
          <div className="completion">
            <p>
              Download your brief before leaving this page. Your details have
              stayed on your device. No order has been submitted or payment
              taken.
            </p>
            <button className="btn primary" onClick={download}>
              <Download size={17} />
              Download onboarding summary
            </button>
            <p>
              Keep the summary and your original files together. Visit the
              contact page for available handoff details.
            </p>
            <Link className="text-link" href="/contact">
              Contact ApnaPortFolio <ArrowRight size={14} />
            </Link>
            <button className="edit-button" onClick={() => go(4)}>
              Back to review
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
