import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { useState } from "react";

import { businessPackages, creatorPoints, digitalCourses, skills, steps } from "@/lib/site-content";
import { siteImage } from "@/lib/site-images";
import { cn } from "@/lib/utils";

import { Tilt } from "./interactive";
import { Accent, Eyebrow, Heading, btn, container } from "./shared";

type Tab = "digital" | "business";

export function Packs() {
  const [tab, setTab] = useState<Tab>("digital");
  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "digital", label: "Digital Courses", count: digitalCourses.length },
    { id: "business", label: "Business Packages", count: businessPackages.length },
  ];
  return (
    <section id="packs" className="bg-ink py-20 text-ink-foreground sm:py-28">
      <div className={container}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow onInk>Knowledge Packs</Eyebrow>
            <Heading>
              Choose your path. <Accent>Start earning online.</Accent>
            </Heading>
            <p className="mt-5 max-w-xl text-lg text-ink-foreground/70">
              Choose your path, build in-demand skills, and start creating income online.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Pack type"
            className="inline-flex shrink-0 self-start rounded-full bg-ink-soft p-1.5 lg:self-auto"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.8rem] font-semibold transition-colors sm:px-5 sm:text-sm",
                  tab === t.id
                    ? "bg-sun text-sun-foreground"
                    : "text-ink-foreground/70 hover:text-ink-foreground",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "inline-flex size-6 items-center justify-center rounded-full text-xs",
                    tab === t.id ? "bg-ink text-ink-foreground" : "bg-ink text-ink-foreground/70",
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {tab === "digital" ? (
          <ul role="tabpanel" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {digitalCourses.map((pack) => (
              <li
                key={pack.name}
                className="reveal group flex flex-col rounded-3xl bg-ink-soft p-5 transition-shadow duration-300 hover:ring-2 hover:ring-sun/60"
              >
                <Tilt className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-ink">
                  <img
                    src={siteImage(pack.image)}
                    alt={`${pack.name} pack`}
                    width={420}
                    height={567}
                    loading="lazy"
                    className="h-[88%] w-auto transition-transform duration-200 ease-out [transform:perspective(700px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
                  />
                </Tilt>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sun">
                  {pack.track}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">{pack.name}</h3>
                <p className="mt-2 grow text-sm leading-relaxed text-ink-foreground/70">
                  {pack.text}
                </p>
                <a href="#packs" className={cn(btn.base, btn.sun, "mt-5 w-full")}>
                  Buy Now <ArrowUpRight className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <ul role="tabpanel" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessPackages.map((pack) => (
              <li
                key={pack.name}
                className="group flex flex-col overflow-hidden rounded-3xl bg-ink-soft"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={siteImage(pack.image)}
                    alt={pack.name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex grow flex-col p-6">
                  <h3 className="font-display text-xl font-bold">{pack.name}</h3>
                  {pack.text && (
                    <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">
                      {pack.text}
                    </p>
                  )}
                  <a
                    href="#packs"
                    className={cn(btn.base, btn.outlineOnInk, "mt-6 self-start px-5 py-2.5")}
                  >
                    Buy Now <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function SkillsBand() {
  return (
    <section className="py-16 sm:py-20" aria-label="Skills you can learn">
      <div className={cn(container, "grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center")}>
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Seventeen skills. <Accent>One place to learn them.</Accent>
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {skills.map((skill, i) => (
            <li
              key={skill}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold",
                i % 5 === 0
                  ? "border-transparent bg-primary text-primary-foreground"
                  : i % 5 === 3
                    ? "border-transparent bg-sun text-sun-foreground"
                    : "border-border bg-card",
              )}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CreatorProgram() {
  return (
    <section id="creator" className="pb-20 sm:pb-28">
      <div className={container}>
        <div className="grid overflow-hidden rounded-[2.25rem] bg-primary text-primary-foreground lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/75">
              Launch your freelance journey with our
            </p>
            <h2 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
              Creator <Accent>Program.</Accent>
            </h2>
            <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {creatorPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm font-medium leading-snug sm:text-base"
                >
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sun text-sun-foreground">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <a href="#packs" className={cn(btn.base, btn.sun, "mt-10 px-7 py-3.5 text-base")}>
              Join Now <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="relative flex items-end justify-center bg-ink px-8 pt-10">
            <img
              src={siteImage("creator-program.webp")}
              alt="Creator Program community chat on a phone"
              width={572}
              height={738}
              loading="lazy"
              className="max-h-[30rem] w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const step = steps[active] ?? steps[0];
  const last = active === steps.length - 1;
  return (
    <section id="how" className="border-t border-border bg-card py-20 sm:py-28">
      <div className={container}>
        <Eyebrow>How it works</Eyebrow>
        <Heading>
          Learn. Create. Earn. <Accent>Repeat.</Accent>
        </Heading>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Start with learning, build real skills, join Creator Program, and turn your knowledge into
          income through freelancing and opportunities.
        </p>

        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-border" aria-hidden />
          <div
            className="absolute left-0 top-0 h-0.5 bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${((active + 1) / steps.length) * 100}%` }}
            aria-hidden
          />
          <ol className="grid grid-cols-4 gap-2 sm:gap-8">
            {steps.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  aria-label={`Step ${i + 1}: ${item.title}`}
                  className="group w-full pt-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span
                    className={cn(
                      "block font-serif text-5xl italic leading-none transition-all duration-300 group-hover:-translate-y-1 sm:text-7xl",
                      i <= active ? "text-primary" : "text-foreground/25",
                      i === active && "sm:scale-110 sm:origin-left",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "mt-3 hidden font-display text-lg font-bold transition-colors sm:block",
                      i === active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-live="polite"
          className="mt-8 grid gap-8 rounded-3xl bg-ink p-7 text-ink-foreground sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"
        >
          <div key={active} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sun">
              Step {active + 1} of {steps.length}
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{step.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-foreground/75">{step.text}</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setActive((v) => Math.max(0, v - 1))}
              disabled={active === 0}
              aria-label="Previous step"
              className={cn(
                btn.base,
                btn.outlineOnInk,
                "size-12 px-0 disabled:opacity-30 disabled:hover:translate-y-0",
              )}
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setActive((v) => (last ? 0 : v + 1))}
              className={cn(btn.base, btn.sun, "h-12 whitespace-nowrap")}
            >
              {last ? (
                <>
                  Start again <RotateCcw className="size-4" />
                </>
              ) : (
                <>
                  Next step <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
