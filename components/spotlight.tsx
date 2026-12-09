"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";
import { templates } from "@/data/templates";
import { MiniPortfolio } from "./mini-portfolio";

export function Spotlight() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const t = templates[index],
    phone = templates[(index + 1) % templates.length];
  return (
    <div className="spotlight">
      <div className="stage">
        <div className="stage-top">
          <span className="live-dot" />
          TEMPLATE SPOTLIGHT <span className="stage-rule" />
        </div>
        <motion.div
          className="devices"
          key={t.slug}
          initial={{ y: reduced ? 0 : 5 }}
          animate={{ y: 0 }}
          transition={{ duration: reduced ? 0 : 0.3 }}
        >
          <Link className="browser-frame" href={`/preview/${t.slug}`}>
            <span className="sr-only">{`Open ${t.name} desktop demo`}</span>
            <div aria-hidden="true" className="browser-bar">
              <span className="traffic">
                <i />
                <i />
                <i />
              </span>
              <LockKeyhole size={9} />
              <span>
                {new URL(site.origin).host}/preview/{t.slug}
              </span>
            </div>
            <MiniPortfolio template={t} priority={index === 0} />
          </Link>
          <Link className="phone-frame" href={`/preview/${phone.slug}`}>
            <span className="sr-only">{`Open ${phone.name} mobile demo`}</span>
            <div aria-hidden="true" className="phone-status">
              <span>9:41</span>
              <i />
              <span>▪ ▰</span>
            </div>
            <MiniPortfolio template={phone} />
            <div className="phone-home" />
          </Link>
        </motion.div>
        <Link className="stage-live" href={`/preview/${t.slug}`}>
          Live preview <ArrowUpRight size={13} />
        </Link>
      </div>
      <div className="stage-footer">
        <div aria-live="polite">
          <span className="folio-count">0{index + 1} / 05</span>
          <strong>{t.name}</strong>
          <span className="stage-name"> · {t.audience}</span>
        </div>
        <div className="stage-controls">
          <button
            aria-label="Previous template"
            onClick={() =>
              setIndex((index + templates.length - 1) % templates.length)
            }
          >
            <ArrowLeft size={16} />
          </button>
          <button
            aria-label="Next template"
            onClick={() => setIndex((index + 1) % templates.length)}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
