import { Eye, Lock, ShieldCheck, Users } from "lucide-react";

type Principle = {
  title: string;
  description: string;
  icon: typeof ShieldCheck;
};

const PRINCIPLES: Principle[] = [
  {
    title: "PEOPLE STAY IN CONTROL",
    description:
      "Robi-X prepares summaries and answers. People decide what to keep, share or act on.",
    icon: Users,
  },
  {
    title: "EVERYONE KNOWS ROBI-X IS THERE",
    description:
      "Robi-X is meant to be used openly, with everyone in the conversation aware that it is listening.",
    icon: Lock,
  },
  {
    title: "PLATFORM GOVERNANCE",
    description:
      "Access control, audit trails and data handling follow the policies of the TMU Enablement Platform, the same foundation used by Robi Care.",
    icon: Eye,
  },
  {
    title: "NOT A MEDICAL OR LEGAL ADVISOR",
    description:
      "Robi-X describes and summarises. Doctors, teachers and professionals make the decisions in their own fields.",
    icon: ShieldCheck,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="privacy.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · PRIVACY
          </p>
          <h1 className="heading-condensed mt-5 text-4xl text-foreground md:text-[72px]">
            AI ASSISTS. PEOPLE DECIDE.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Robi-X is built to support people in their conversations, never to
            replace their judgment.
          </p>
        </div>
      </section>

      {/* Four principles — light band */}
      <section data-ocid="privacy.principles.section" className="section-light">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="eyebrow text-label">OUR PRINCIPLES</p>
          <h2 className="heading-condensed mt-4 text-3xl text-light-foreground md:text-5xl">
            FOUR PRINCIPLES
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  data-ocid={`privacy.principle.${index + 1}`}
                  className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-secondary text-accent">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="heading-condensed mt-6 text-xl text-foreground md:text-2xl">
                    {principle.title === "EVERYONE KNOWS ROBI-X IS THERE" ? (
                      <>
                        EVERYONE KNOWS{" "}
                        <span className="whitespace-nowrap">ROBI-X</span> IS
                        THERE
                      </>
                    ) : (
                      principle.title
                    )}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
