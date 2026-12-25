import {
  Building2,
  Globe2,
  Languages,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: typeof Languages;
};

const FEATURES: Feature[] = [
  {
    title: "HD VIDEO AND CLEAR AUDIO",
    description: "From the app, the web, or a simple phone call.",
    icon: Languages,
  },
  {
    title: "DIAL ANY PHONE NUMBER",
    description: "Bring anyone into the session with one call.",
    icon: Lock,
  },
  {
    title: "REAL-TIME TRANSLATION",
    description:
      "Each participant hears the others in their own language, across 100+ languages.",
    icon: Sparkles,
  },
  {
    title: "TRANSLATED CHAT",
    description: "Every chat message appears in the reader's own language.",
    icon: Users,
  },
  {
    title: "SCREEN SHARING",
    description: "Share your screen with everyone in the session.",
    icon: Globe2,
  },
  {
    title: "RECORDING AND TRANSCRIPT",
    description: "Every session recorded with a full transcript.",
    icon: Building2,
  },
];

type EcosystemLink = {
  label: string;
  href: string;
};

const ECOSYSTEM_LINKS: EcosystemLink[] = [
  { label: "Robi Care", href: "https://www.robi.care" },
  { label: "TeleMeetUp", href: "https://app.telemeetup.com" },
  { label: "Morshid", href: "https://www.morshid.ma" },
  { label: "TMU AI DAO", href: "https://dao.tmu.ai" },
];

export default function PlatformPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="platform.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · THE PLATFORM
          </p>
          <h1 className="heading-condensed mt-5 max-w-4xl text-4xl text-foreground md:text-[72px]">
            BUILT ON THE TMU · TELEMEETUP ENABLEMENT PLATFORM
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Robi-X runs on the same platform behind Robi Care and Morshid, so
            every Robi-X conversation comes with everything TeleMeetUp already
            delivers.
          </p>
        </div>
      </section>

      {/* Six feature cards */}
      <section
        data-ocid="platform.features.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                data-ocid={`platform.feature.${index + 1}`}
                className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-secondary text-accent">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h2 className="heading-condensed mt-6 text-lg text-foreground md:text-xl">
                  {feature.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* TMUDFD — light section */}
      <section data-ocid="platform.tmudfd.section" className="section-light">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="eyebrow text-label">NO-CODE AI AGENTS</p>
          <h2 className="heading-condensed mt-4 text-3xl text-light-foreground md:text-5xl">
            GO FURTHER WITH TMUDFD
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-light-muted md:text-lg">
            Organisations can build their own multilingual, voice-enabled AI
            agents on TMUDFD without writing code, and add them to their own
            website.
          </p>
        </div>
      </section>

      {/* TMU ecosystem links */}
      <section
        data-ocid="platform.ecosystem.section"
        className="border-t border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <p className="eyebrow text-muted-foreground">
            Part of the TMU ecosystem:
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            {ECOSYSTEM_LINKS.map((link, index) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-ocid={`platform.ecosystem.link.${index + 1}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-foreground underline-offset-4 transition-smooth hover:text-accent hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
