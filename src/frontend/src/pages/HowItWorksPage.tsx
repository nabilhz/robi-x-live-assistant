import { FileText, ListChecks, MessageSquareQuote } from "lucide-react";

type Step = {
  number: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "JOIN THE CONVERSATION",
    description:
      "People join from the app, from the web, or with a simple phone call from inside the session.",
  },
  {
    number: "02",
    title: "ROBI-X LISTENS AND TRANSLATES",
    description:
      "Robi-X follows the conversation in real time and translates for each participant in their own language.",
  },
  {
    number: "03",
    title: "EVERYONE LEAVES WITH THE SAME UNDERSTANDING",
    description:
      "A summary, the decisions and the action items, in each person's own language.",
  },
];

type Output = {
  title: string;
  description: string;
  icon: typeof MessageSquareQuote;
};

const OUTPUTS: Output[] = [
  {
    title: "Short Overview",
    description:
      "The essentials of the conversation in a few lines, ready to share.",
    icon: MessageSquareQuote,
  },
  {
    title: "Q&A Summary",
    description: "The questions asked and the answers given, kept together.",
    icon: ListChecks,
  },
  {
    title: "Custom Brief",
    description:
      "A brief at the length you choose, with the decisions and action items.",
    icon: FileText,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="how_it_works.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · HOW IT WORKS
          </p>
          <h1 className="heading-condensed mt-5 text-4xl text-foreground md:text-[72px]">
            HOW IT WORKS
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Robi-X works inside the conversation, while it happens. Here is what
            that looks like.
          </p>
        </div>
      </section>

      {/* Three numbered steps */}
      <section
        data-ocid="how_it_works.steps.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li
              key={step.number}
              data-ocid={`how_it_works.step.${index + 1}`}
              className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
            >
              <span className="font-mono text-5xl font-bold leading-none text-gradient md:text-6xl">
                {step.number}
              </span>
              <h2 className="heading-condensed mt-6 text-xl text-foreground md:text-2xl">
                {step.number === "02" ? (
                  <>
                    <span className="whitespace-nowrap">ROBI-X</span> LISTENS
                    AND TRANSLATES
                  </>
                ) : (
                  step.title
                )}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Choose the output you need */}
      <section
        data-ocid="how_it_works.outputs.section"
        className="border-y border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <h2 className="heading-condensed text-3xl text-foreground md:text-5xl">
            CHOOSE THE OUTPUT YOU NEED
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
            {OUTPUTS.map((output, index) => {
              const Icon = output.icon;
              return (
                <article
                  key={output.title}
                  data-ocid={`how_it_works.output.${index + 1}`}
                  className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-secondary text-accent">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="heading-condensed mt-6 text-xl text-foreground md:text-2xl">
                    {output.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {output.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ask Robi — light section */}
      <section data-ocid="how_it_works.ask.section" className="section-light">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <h2 className="heading-condensed text-3xl text-light-foreground md:text-5xl">
            ASK ROBI
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-light-muted md:text-lg">
            After the conversation, ask Robi about anything that was said and
            get the answer in your own language.
          </p>
        </div>
      </section>
    </div>
  );
}
