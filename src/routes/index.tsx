import { createFileRoute } from "@tanstack/react-router";

import { SiteHeader, Hero, Press } from "@/components/home/top";
import { Packs, SkillsBand, CreatorProgram, HowItWorks } from "@/components/home/learn";
import {
  Stories,
  Guests,
  CareerPaths,
  WhyUs,
  Voices,
  Experts,
  Faq,
  SiteFooter,
} from "@/components/home/proof";

const title = "IDIGITALPRENEUR — Learn Digital Skills. Build a Life That Pays.";
const description =
  "Learn what matters, apply what works, and build income that grows with you. Courses, business packages and a Creator Program in five languages.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Press />
        <Packs />
        <SkillsBand />
        <CreatorProgram />
        <HowItWorks />
        <Stories />
        <Guests />
        <CareerPaths />
        <WhyUs />
        <Voices />
        <Experts />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
