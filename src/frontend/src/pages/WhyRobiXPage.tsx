import { Check, Minus } from "lucide-react";

type ComparisonRow = {
  general: string;
  robi: string;
};

const ROWS: ComparisonRow[] = [
  {
    general: "Works after the conversation is over.",
    robi: "Works while the conversation is happening.",
  },
  {
    general: "Needs a transcript to be typed, pasted or uploaded.",
    robi: "Listens directly, in the room or on the call.",
  },
  {
    general: "Produces one summary for everyone.",
    robi: "Gives each participant the summary in their own language.",
  },
  {
    general: "Treats language as a translation problem.",
    robi: "Treats language as part of the conversation.",
  },
  {
    general: "Leaves the decision to the tool.",
    robi: "Leaves the decision to the people.",
  },
  {
    general: "One assistant, one output.",
    robi: "One assistant, many moments, many outputs.",
  },
];

type Highlight = {
  title: string;
  description: string;
};

const HIGHLIGHTS: Highlight[] = [
  {
    title: "PRESENT, NOT AFTERWARDS",
    description:
      "Robi-X joins the moment as it happens, so nothing depends on someone remembering to record it or write it up later.",
  },
  {
    title: "EVERY VOICE IN THE ROOM",
    description:
      "Each participant is heard in the language they speak and receives what they need in the language they read.",
  },
  {
    title: "THE HUMAN STAYS IN CHARGE",
    description:
      "Robi-X prepares, clarifies and remembers. People choose, agree and decide.",
  },
  {
    title: "MEMORY YOU CAN RETURN TO",
    description:
      "Conversations become something you can keep, revisit and share, instead of something that disappears when the room empties.",
  },
];

export default function WhyRobiXPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="why_robi_x.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · WHY{" "}
            <span className="whitespace-nowrap">ROBI-X</span>
          </p>
          <h1 className="heading-condensed mt-5 max-w-4xl text-4xl text-foreground md:text-[72px]">
            AI CAN SUMMARISE A CONVERSATION.{" "}
            <span className="whitespace-nowrap">ROBI-X</span> IS PART OF IT.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Most AI tools sit outside the conversation. You talk, then you copy
            the transcript in, then you read a summary that was written by
            something that was never there. Robi-X is different. It is present
            while people speak, and it works for the people in the room.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section
        data-ocid="why_robi_x.comparison.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <h2 className="heading-condensed text-3xl text-foreground md:text-5xl">
          A DIFFERENT KIND OF ASSISTANT
        </h2>
        <div className="mt-10 overflow-hidden rounded-lg border border-border">
          <table
            data-ocid="why_robi_x.comparison.table"
            className="w-full border-collapse text-left"
          >
            <thead>
              <tr className="bg-secondary">
                <th
                  scope="col"
                  className="w-1/2 border-b border-border px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground md:px-8 md:py-5"
                >
                  General AI assistants
                </th>
                <th
                  scope="col"
                  className="w-1/2 border-b border-l border-border px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] text-primary md:px-8 md:py-5"
                >
                  <span className="whitespace-nowrap">Robi-X</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, index) => (
                <tr
                  key={row.general}
                  data-ocid={`why_robi_x.comparison.row.${index + 1}`}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-5 align-top text-base leading-relaxed text-muted-foreground md:px-8 md:py-6">
                    <span className="flex gap-3">
                      <Minus
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/70"
                      />
                      <span>{row.general}</span>
                    </span>
                  </td>
                  <td className="border-l border-border/60 px-5 py-5 align-top text-base leading-relaxed text-foreground md:px-8 md:py-6">
                    <span className="flex gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{row.robi}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Four highlight cards — light band */}
      <section
        data-ocid="why_robi_x.highlights.section"
        className="section-light"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <h2 className="heading-condensed text-3xl text-light-foreground md:text-5xl">
            WHAT MAKES IT DIFFERENT
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
            {HIGHLIGHTS.map((highlight, index) => (
              <article
                key={highlight.title}
                data-ocid={`why_robi_x.highlight.${index + 1}`}
                className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
              >
                <span className="font-mono text-sm font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-condensed mt-4 text-xl text-foreground md:text-2xl">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section
        data-ocid="why_robi_x.closing.section"
        className="border-t border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="heading-condensed max-w-4xl text-3xl text-foreground md:text-5xl">
            The conversation belongs to the people in it. Robi-X makes sure it
            is not lost.
          </p>
        </div>
      </section>
    </div>
  );
}
