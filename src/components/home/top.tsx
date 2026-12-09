import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { heroStats, languages, navLinks, pressLogos, tools } from "@/lib/site-content";
import { siteImage } from "@/lib/site-images";
import { cn } from "@/lib/utils";

import { CountUp, useActiveSection } from "./interactive";
import { Accent, btn, container } from "./shared";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-6xl relative overflow-hidden rounded-[1.75rem] bg-ink text-ink-foreground shadow-lift">
        <div className="scroll-progress absolute inset-x-0 bottom-0 h-[3px] bg-sun" aria-hidden />
        <div className="flex items-center justify-between gap-4 py-3 pl-5 pr-3">
          <a href="#top" className="shrink-0" aria-label="IDIGITALPRENEUR home">
            <img
              src={siteImage("idp-logo.webp")}
              alt="IDIGITALPRENEUR — The Digital Academy"
              width={640}
              height={128}
              className="h-8 w-auto sm:h-9"
            />
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href.slice(1) ? "location" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-ink-foreground",
                  active === link.href.slice(1) ? "bg-ink-soft text-sun" : "text-ink-foreground/70",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#packs"
              className={cn(btn.base, btn.outlineOnInk, "hidden px-5 py-2.5 sm:inline-flex")}
            >
              Log in
            </a>
            <a
              href="#packs"
              className={cn(btn.base, btn.sun, "whitespace-nowrap px-4 py-2.5 sm:px-5")}
            >
              Register Now
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            className="grid gap-1 border-t border-ink-foreground/10 p-3 lg:hidden"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-foreground/80 hover:bg-ink-soft"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function ToolShelf() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <>
      <p
        aria-live="polite"
        className={cn(
          "pl-24 text-xs font-bold uppercase tracking-[0.22em] transition-colors sm:pl-28",
          picked ? "text-sun" : "text-ink-foreground/60",
        )}
      >
        {picked ?? "Tools you'll master"}
      </p>
      <ul className="mt-12 grid grid-cols-5 gap-3" onMouseLeave={() => setPicked(null)}>
        {tools.map((tool, i) => (
          <li key={tool.name} className={cn(i % 2 === 1 && "translate-y-2")}>
            <button
              type="button"
              aria-label={tool.name}
              aria-pressed={picked === tool.name}
              onMouseEnter={() => setPicked(tool.name)}
              onFocus={() => setPicked(tool.name)}
              onClick={() => setPicked(tool.name)}
              className={cn(
                "block w-full rounded-2xl bg-ink-soft p-1.5 transition duration-200 hover:-translate-y-1.5 hover:scale-110 focus-visible:outline-2 focus-visible:outline-sun",
                picked === tool.name && "-translate-y-1.5 scale-110 ring-2 ring-sun",
                picked && picked !== tool.name && "opacity-50",
              )}
            >
              <img
                src={siteImage(`tool-${tool.icon}.webp`)}
                alt=""
                width={120}
                height={120}
                className="aspect-square w-full"
              />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="paper-grid absolute inset-0 -z-10 mask-b-from-40%" aria-hidden />
      <div
        className={cn(
          container,
          "grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20",
        )}
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            The Digital Academy
          </p>
          <h1 className="mt-6 font-display text-[3.25rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Learn digital{" "}
            <span className="relative isolate inline-block whitespace-nowrap">
              <span
                className="absolute inset-x-[-0.12em] bottom-[0.06em] top-[0.42em] -z-10 -rotate-1 rounded-md bg-sun"
                aria-hidden
              />
              skills.
            </span>
            <br />
            <span className="text-primary">
              <Accent>Build a life that pays.</Accent>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Learn what matters, apply what works, and build income that grows with you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#packs" className={cn(btn.base, btn.primary, "px-7 py-3.5 text-base")}>
              Explore Courses <ArrowUpRight className="size-4" />
            </a>
            <a href="#packs" className={cn(btn.base, btn.outline, "px-7 py-3.5 text-base")}>
              Log in
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold">Learn in your language:</span>
            {languages.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-3 -top-10 z-10 flex size-28 -rotate-12 flex-col items-center justify-center rounded-full bg-sun text-center text-sun-foreground shadow-lift sm:-left-8 sm:size-32">
            <span className="font-display text-3xl font-extrabold leading-none">300k+</span>
            <span className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest">
              students
            </span>
          </div>
          <div className="rounded-[2rem] bg-ink p-6 text-ink-foreground shadow-lift sm:p-8">
            <ToolShelf />
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ink-foreground/15 pt-6">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-bold sm:text-4xl">
                    <CountUp value={stat.value} />
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-ink-foreground/65 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Press() {
  return (
    <section className="border-y border-border bg-card" aria-label="Latest news and media coverage">
      <div className={cn(container, "flex flex-col items-center gap-6 py-8 lg:flex-row lg:gap-10")}>
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
          Latest news &amp; media coverage
        </p>
        <ul className="grid w-full grid-cols-3 items-center gap-x-6 gap-y-4 sm:grid-cols-6">
          {pressLogos.map((logo) => (
            <li key={logo.name} className="flex justify-center">
              <img
                src={siteImage(logo.image)}
                alt={logo.name}
                width={163}
                height={56}
                loading="lazy"
                className="h-9 w-auto opacity-70 mix-blend-multiply"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
