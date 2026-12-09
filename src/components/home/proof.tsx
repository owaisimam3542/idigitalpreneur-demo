import { ArrowUpRight, Plus, Quote } from "lucide-react";

import {
  careerPaths,
  experts,
  faqs,
  guests,
  navLinks,
  stories,
  testimonials,
  whyStats,
} from "@/lib/site-content";
import { useState } from "react";
import { siteImage } from "@/lib/site-images";
import { cn } from "@/lib/utils";

import { CountUp } from "./interactive";
import { Accent, Eyebrow, Heading, btn, container } from "./shared";

export function Stories() {
  return (
    <section id="stories" className="py-20 sm:py-28">
      <div className={container}>
        <Eyebrow>Success stories</Eyebrow>
        <Heading className="max-w-4xl">
          They all had every reason to give up, but they chose to{" "}
          <Accent>learn something new instead.</Accent>
        </Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Each story, each journey, worth learning from.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {stories.map((story) => (
            <li key={story.title} className="reveal">
              <a
                href="#stories"
                className="group block overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={siteImage(story.image)}
                    alt=""
                    width={960}
                    height={540}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold leading-tight">{story.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    Read more{" "}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Guests() {
  return (
    <section className="bg-ink py-20 text-ink-foreground sm:py-28">
      <div className={container}>
        <Eyebrow onInk>Guest sessions</Eyebrow>
        <Heading>
          Learn from people <Accent>who’ve done it.</Accent>
        </Heading>
        <p className="mt-5 max-w-2xl text-lg text-ink-foreground/70">
          We bring successful founders, industry leaders and professionals to IDIGITALPRENEUR for
          exclusive live trainings, workshops and special sessions.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guests.map((guest) => (
            <li key={guest.name} className="reveal group">
              <img
                src={siteImage(guest.image)}
                alt={guest.name}
                width={336}
                height={403}
                loading="lazy"
                className="w-full rounded-3xl transition duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1"
              />
              <h3 className="mt-5 font-display text-xl font-bold">{guest.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">{guest.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CareerPaths() {
  const [active, setActive] = useState(0);
  const path = careerPaths[active] ?? careerPaths[0];
  const tone = active % 3;
  return (
    <section className="py-20 sm:py-28">
      <div className={container}>
        <Eyebrow>Career paths</Eyebrow>
        <Heading>
          Choose your <Accent>career path.</Accent>
        </Heading>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Explore industry-ready skills and discover the path that matches your passion and future
          goals.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <ul className="flex flex-wrap gap-2.5 lg:flex-col lg:gap-0 lg:divide-y lg:divide-border lg:border-y lg:border-border">
            {careerPaths.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-full border px-4 py-2.5 text-left font-display text-base font-bold transition-all focus-visible:outline-2 focus-visible:outline-ring lg:rounded-none lg:border-0 lg:px-2 lg:py-5 lg:text-2xl",
                    i === active
                      ? "border-foreground bg-foreground text-background lg:bg-transparent lg:pl-5 lg:text-primary"
                      : "border-border text-foreground/70 hover:text-foreground lg:hover:pl-4",
                  )}
                >
                  <span aria-hidden>{item.emoji}</span>
                  <span className="min-w-0 grow">{item.title}</span>
                  <ArrowUpRight
                    className={cn(
                      "hidden size-5 shrink-0 transition-all lg:block",
                      i === active ? "rotate-45 opacity-100" : "opacity-0 group-hover:opacity-60",
                    )}
                  />
                </button>
              </li>
            ))}
          </ul>
          <div
            aria-live="polite"
            className={cn(
              "flex min-h-80 flex-col rounded-[2rem] p-8 transition-colors duration-500 sm:p-12",
              tone === 0 && "bg-primary text-primary-foreground",
              tone === 1 && "bg-ink text-ink-foreground",
              tone === 2 && "bg-sun text-sun-foreground",
            )}
          >
            <div
              key={active}
              className="flex grow flex-col animate-in fade-in zoom-in-95 duration-500"
            >
              <span className="text-6xl sm:text-7xl" aria-hidden>
                {path.emoji}
              </span>
              <h3 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                {path.title}
              </h3>
              <p className="mt-4 max-w-xl grow text-base leading-relaxed opacity-85 sm:text-lg">
                {path.text}
              </p>
              <a
                href="#packs"
                className={cn(
                  btn.base,
                  tone === 2 ? btn.ink : btn.sun,
                  "mt-8 self-start px-7 py-3.5",
                )}
              >
                Explore Courses <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="bg-ink py-20 text-ink-foreground sm:py-24">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end")}>
        <div>
          <Eyebrow onInk>Why us?</Eyebrow>
          <Heading>
            We don’t just teach. <Accent>We transform.</Accent>
          </Heading>
          <p className="mt-5 max-w-md text-lg text-ink-foreground/70">
            Learn without limits. Master skills, track progress, and access everything anytime,
            anywhere.
          </p>
        </div>
        <dl className="grid grid-cols-3 divide-x divide-ink-foreground/15">
          {whyStats.map((stat) => (
            <div key={stat.label} className="px-4 first:pl-0 sm:px-8">
              <dd className="font-display text-4xl font-extrabold text-sun sm:text-6xl">
                <CountUp value={stat.value} />
              </dd>
              <dt className="mt-2 text-xs text-ink-foreground/70 sm:text-sm">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Voices() {
  return (
    <section className="py-20 sm:py-28">
      <div className={container}>
        <Eyebrow>Learner voices</Eyebrow>
        <Heading className="max-w-4xl">
          Loved by thousands who turned their skills into <Accent>real income.</Accent>
        </Heading>
        <ul className="mt-12 gap-5 space-y-5 md:columns-2 lg:columns-3">
          {testimonials.map((item) => (
            <li
              key={item.name}
              className="break-inside-avoid rounded-3xl border border-border bg-card p-7"
            >
              <Quote className="size-7 fill-primary text-primary" aria-hidden />
              <blockquote className="mt-4 font-serif text-2xl leading-snug">
                {item.quote}
              </blockquote>
              <p className="mt-5 text-sm font-bold">{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experts() {
  return (
    <section className="border-y border-border bg-card py-20 sm:py-28">
      <div className={container}>
        <Eyebrow>Trainers</Eyebrow>
        <Heading>
          Meet <Accent>‘d’ Experts.</Accent>
        </Heading>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {experts.map((expert) => (
            <li key={expert.name} className="reveal group">
              <img
                src={siteImage(expert.image)}
                alt={expert.name}
                width={480}
                height={480}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover transition duration-300 group-hover:-translate-y-1.5 group-hover:rotate-1"
              />
              <h3 className="mt-4 font-display text-lg font-bold sm:text-xl">{expert.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{expert.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[0.8fr_1.2fr]")}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <Heading className="lg:text-5xl">
            What would you like to <Accent>know about us?</Accent>
          </Heading>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((item, i) => (
            <details key={item.q} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-bold sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary transition-transform group-open:rotate-45 group-open:bg-sun">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-6xl rounded-[2.25rem] bg-ink px-6 py-14 text-ink-foreground sm:px-12 sm:py-16">
        <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
          Learn digital skills.{" "}
          <span className="text-sun">
            <Accent>Build a life that pays.</Accent>
          </span>
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#packs" className={cn(btn.base, btn.sun, "px-7 py-3.5 text-base")}>
            Register Now <ArrowUpRight className="size-4" />
          </a>
          <a href="#packs" className={cn(btn.base, btn.outlineOnInk, "px-7 py-3.5 text-base")}>
            Explore Courses
          </a>
        </div>
        <div className="mt-14 flex flex-col gap-6 border-t border-ink-foreground/15 pt-8 md:flex-row md:items-center md:justify-between">
          <img
            src={siteImage("idp-logo.webp")}
            alt="IDIGITALPRENEUR — The Digital Academy"
            width={640}
            height={128}
            loading="lazy"
            className="h-8 w-auto self-start"
          />
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-foreground/70 hover:text-ink-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-ink-foreground/55">© IDIGITALPRENEUR</p>
        </div>
      </div>
    </footer>
  );
}
