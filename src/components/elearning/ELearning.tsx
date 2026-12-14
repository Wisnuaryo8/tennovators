"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Dialog } from "@/components/ui/Dialog";
import ui from "@/components/ui/ui.module.css";
import s from "./elearning.module.css";

type Stage = {
  title: string;
  progress: number;
  duration?: string;
  heading?: string;
  body?: string;
  material?: { name: string; size: string };
};

// Copy for Stage 2 is taken verbatim from the Figma prototype. Other stages had no content in the design.
const stages: Stage[] = [
  { title: "What is Carbon Emissions", progress: 100 },
  {
    title: "Introduction to Carbon Tax",
    progress: 0,
    duration: "30 mins",
    heading: "Apa itu Pajak Karbon?",
    body: "Dalam bagian pertama dalam modul ini, kamu akan mempelajari apa itu pajak karbon dan pentingnya pajak karbon dalam memerangi perubahan iklim. Anda akan mempelajari cara kerja pajak karbon, mengapa pajak karbon diterapkan, dan bagaimana pajak karbon berdampak pada perusahaan sebagai penghasil emisi.",
    material: { name: "Stage 1 - 1. Pajak Karbon.pdf", size: "1.6 Mb" },
  },
  { title: "Working Characteristics", progress: 0 },
  { title: "Fuel Consumptions", progress: 0 },
  { title: "Fuel Efficiency", progress: 0 },
  { title: "Introduction to UT Ace", progress: 0 },
  { title: "Quiz", progress: 0 },
];

const lockedLevels = ["Level 2 - Intermediate", "Level 3 - Expert", "Level 4 - Master"];

function Progress({ value }: { value: number }) {
  if (value >= 100) return <Icon name="stage-done" size={48} />;
  const r = 23;
  const c = 2 * Math.PI * r;
  return (
    <span className={s.ring} aria-hidden>
      <svg width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r={r} fill="none" stroke="#dbdde3" strokeWidth="1" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="#ffd501"
          strokeWidth="2"
          strokeDasharray={`${(value / 100) * c} ${c}`}
          transform="rotate(-90 24 24)"
        />
      </svg>
      <span>{value}%</span>
    </span>
  );
}

export function ELearning() {
  const [active, setActive] = useState(1);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [open, setOpen] = useState(true);
  const [claimOpen, setClaimOpen] = useState(false);
  const done = stages.filter((st) => st.progress >= 100).length;
  const stage = stages[active];
  const q = query.trim().toLowerCase();
  const visible = stages.map((st, i) => ({ st, i })).filter(({ st }) => st.title.toLowerCase().includes(q));

  return (
    <div className={s.page}>
      <div className={s.head}>
        <h1 className={s.title}>E-Learning</h1>
        <form className={s.search} role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            placeholder="Search Course"
            aria-label="Search course"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <Icon name="search-button" size={34} />
          </button>
        </form>
      </div>

      <section className={s.level} aria-labelledby="level-1">
        <h2 className={s.levelHeading}>
          <button
            type="button"
            id="level-1"
            className={s.levelBar}
            aria-expanded={open}
            aria-controls="level-1-body"
            onClick={() => setOpen((v) => !v)}
          >
            Level 1 - Beginner
            <Icon name="chevron-down" width={17} height={10} className={s.chevron} />
          </button>
        </h2>

        <div className={s.levelBody} id="level-1-body" hidden={!open}>
          <div className={s.stages}>
            <h3 className={s.stagesHead}>What’s in this level?</h3>
            <ol className={s.stageList}>
              {visible.map(({ st, i }) => (
                <li key={st.title}>
                  <button
                    type="button"
                    className={s.stage}
                    aria-current={i === active ? "step" : undefined}
                    onClick={() => {
                      setActive(i);
                      setNotice("");
                    }}
                  >
                    <Progress value={st.progress} />
                    <span className={s.stageText}>
                      <span>Stage {i + 1}</span>
                      <strong>{st.title}</strong>
                    </span>
                    <span className="sr-only">{st.progress >= 100 ? ", completed" : `, ${st.progress}% done`}</span>
                    <Icon name="chevron-down" width={17} height={10} className={s.stageChevron} />
                  </button>
                </li>
              ))}
              {visible.length === 0 && <li className={s.noMatch}>No stage matches “{query}”.</li>}
            </ol>
          </div>

          <article className={s.content} aria-label={`Stage ${active + 1}: ${stage.title}`}>
            <div className={s.player}>
              <Image
                src="/images/course-poster.webp"
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 744px"
                className={s.poster}
                priority
              />
              <span className={s.shadeTop} aria-hidden />
              <span className={s.shadeBottom} aria-hidden />
              <p className={s.posterTitle} aria-hidden>
                {stage.title}
              </p>
              <div className={s.controls} aria-hidden>
                <Image src="/icons/player-controls.svg" alt="" fill className={s.controlIcons} />
                <span className={s.timeline}>
                  <i className={s.loaded} />
                  <i className={s.played} />
                </span>
                <span className={s.time}>12:07 / 30:28</span>
              </div>
              <button
                type="button"
                className={s.play}
                aria-label={`Play video: ${stage.title}`}
                onClick={() => setNotice("The course video is not included in this front-end prototype.")}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
                  <path d="M9 5.5v17l14-8.5z" fill="currentColor" />
                </svg>
              </button>
            </div>

            {stage.heading ? (
              <div className={s.details}>
                <h3 className={s.heading}>{stage.heading}</h3>
                <p className={s.duration}>
                  <Icon name="clock" width={23} height={20} />
                  <b>Duration</b>
                  <span>{stage.duration}</span>
                </p>
                <p className={s.body}>{stage.body}</p>
                {stage.material && (
                  <>
                    <h4 className={s.materialsTitle}>Materials</h4>
                    <div className={s.material}>
                      <Icon name="pdf" size={50} />
                      <p>
                        <strong>{stage.material.name}</strong>
                        <span>{stage.material.size}</span>
                      </p>
                      <button
                        type="button"
                        className={s.download}
                        aria-label={`Download ${stage.material.name}`}
                        onClick={() => setNotice("The PDF is not included in this front-end prototype.")}
                      >
                        <Icon name="download" size={36} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className={s.details}>
                <h3 className={s.heading}>{stage.title}</h3>
                <p className={s.empty}>
                  {stage.progress >= 100
                    ? "You finished this stage."
                    : "The Figma prototype only covers Stage 2, so this stage has no material yet."}
                </p>
              </div>
            )}
            <p className={s.notice} role="status">
              {notice}
            </p>
          </article>
        </div>
      </section>

      <ul className={s.locked}>
        {lockedLevels.map((l) => (
          <li key={l} className={s.levelBar} data-locked>
            <Icon name="lock" size={24} />
            {l}
            <span className="sr-only">, locked</span>
          </li>
        ))}
      </ul>

      <div className={s.claimRow}>
        <button type="button" className={s.claim} aria-disabled="true" onClick={() => setClaimOpen(true)}>
          Claim Certificate
        </button>
      </div>

      <Dialog open={claimOpen} onClose={() => setClaimOpen(false)} title="Certificate not ready yet">
        <p className={s.claimText}>
          The certificate unlocks when you finish every stage in Level 1. You have finished {done} of {stages.length}.
        </p>
        <ul className={s.claimList}>
          {stages.map((st) => (
            <li key={st.title} data-done={st.progress >= 100}>
              <span>{st.title}</span>
              <span>{st.progress >= 100 ? "Done" : `${st.progress}%`}</span>
            </li>
          ))}
        </ul>
        <div className={ui.actions}>
          <button
            type="button"
            className={ui.primary}
            onClick={() => {
              setClaimOpen(false);
              const next = stages.findIndex((st) => st.progress < 100);
              if (next >= 0) {
                setQuery("");
                setActive(next);
              }
            }}
          >
            Continue {stages.find((st) => st.progress < 100)?.title}
          </button>
        </div>
      </Dialog>
    </div>
  );
}
