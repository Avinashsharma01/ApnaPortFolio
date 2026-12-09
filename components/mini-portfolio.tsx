import Image from "next/image";
import { ArrowUpRight, Asterisk, BookOpen, MoveUpRight } from "lucide-react";
import type { Template } from "@/data/templates";

export function MiniPortfolio({
  template: t,
  priority = false,
}: {
  template: Template;
  priority?: boolean;
}) {
  return (
    <div className={`mini mini-${t.slug}`}>
      <div className="mini-mast">
        <b>{t.slug === "creative" ? "RIYA®" : t.person}</b>
        <span>
          {t.slug === "architect" ? "Portfolio　/　2026" : t.profession}
        </span>
      </div>
      {t.slug === "architect" ? (
        <>
          <div className="mini-arch-title">
            <span>ARCHITECTURE PORTFOLIO</span>
            <strong>
              Ananya Sharma<span>.</span>
            </strong>
          </div>
          <div className="mini-photo">
            <Image
              src="/images/courtyard.webp"
              alt="Sunlit sandstone courtyard with a sculptural staircase"
              fill
              sizes="(max-width: 700px) 80vw, 530px"
              preload={priority}
            />
          </div>
          <div className="mini-foot">
            <b>01　The Courtyard House</b>
            <ArrowUpRight size={13} />
          </div>
        </>
      ) : t.slug === "creative" ? (
        <>
          <strong className="creative-title">
            Visual
            <br />
            <i>Diary.</i>
          </strong>
          <div className="mini-photo">
            <Image
              src="/images/paper-bloom.webp"
              alt="Folded orange paper bloom on a pink background"
              fill
              sizes="(max-width: 700px) 55vw, 370px"
            />
          </div>
          <div className="mini-foot">
            <b>Paper Bloom</b>
            <ArrowUpRight size={12} />
          </div>
        </>
      ) : t.slug === "executive" ? (
        <div className="mini-abstract">
          <span>BUSINESS PORTFOLIO</span>
          <strong>
            Strategy
            <br />
            <i>in practice.</i>
          </strong>
          <div className="exec-lines" />
          <small>Arjun Mehta　/　Selected cases</small>
        </div>
      ) : t.slug === "marketer" ? (
        <div className="mini-abstract">
          <Asterisk className="mark-star" />
          <span>CAMPAIGN PLAYBOOK</span>
          <strong>
            Ideas that
            <br />
            travel
            <MoveUpRight size="0.7em" />
          </strong>
          <small>Mira Nair　/　Strategy & media</small>
        </div>
      ) : (
        <div className="mini-abstract">
          <BookOpen size="2em" />
          <span>FIELD NOTEBOOK</span>
          <strong>
            Notes from
            <br />
            <i>the field.</i>
          </strong>
          <small>Kabir Rao　/　Economics</small>
        </div>
      )}
    </div>
  );
}
