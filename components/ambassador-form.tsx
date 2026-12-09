"use client";
import { useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { downloadText } from "@/lib/download";
export function AmbassadorForm() {
  const [ready, setReady] = useState(false),
    [fields, setFields] = useState<Record<string, string>>({});
  const labels = [
    "Full name",
    "Email",
    "College or university",
    "Course and year",
    "How would you introduce ApnaPortFolio on campus?",
  ];
  return (
    <div className="intake-panel">
      <span className="mono">Campus ambassador program</span>
      <h2>
        {ready ? "Your application is ready" : "Prepare your application"}
      </h2>
      {ready ? (
        <div className="completion">
          <p>
            Your application is ready to download. It has not been sent. Keep a
            copy for the program’s confirmed application channel.
          </p>
          <button
            className="btn primary"
            onClick={() =>
              downloadText(
                "apnafolio-ambassador-application.txt",
                [
                  "ApnaPortFolio campus ambassador application",
                  "Prepared locally. Not submitted.",
                  "",
                  ...labels.map((k) => k + " — " + fields[k]),
                ].join("\n"),
              )
            }
          >
            <Download size={16} />
            Download application
          </button>
          <Link className="text-link" href="/contact">
            View contact details
          </Link>
          <button className="edit-button" onClick={() => setReady(false)}>
            Edit application
          </button>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={(e) => {
            e.preventDefault();
            setReady(true);
          }}
        >
          {labels.map((l, i) => (
            <label key={l}>
              {l}
              {i === 4 ? (
                <textarea
                  required
                  rows={3}
                  value={fields[l] || ""}
                  onChange={(e) =>
                    setFields({ ...fields, [l]: e.target.value })
                  }
                />
              ) : (
                <input
                  required
                  type={i === 1 ? "email" : "text"}
                  value={fields[l] || ""}
                  onChange={(e) =>
                    setFields({ ...fields, [l]: e.target.value })
                  }
                />
              )}
            </label>
          ))}
          <label className="consent">
            <input type="checkbox" required />
            <span>
              I agree to prepare this application locally and have read the{" "}
              <Link href="/privacy" target="_blank">
                draft privacy policy
              </Link>
              .
            </span>
          </label>
          <button className="btn primary">Prepare application</button>
        </form>
      )}
    </div>
  );
}
