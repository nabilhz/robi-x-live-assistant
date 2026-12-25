import { GET_STARTED_URL } from "@/components/site/site-content";
import { ArrowRight } from "lucide-react";

type Story = {
  label: string;
  title: string;
  moment: string;
  withRobi: string;
  keep: string;
  note?: string;
  image: string;
  alt: string;
};

const STORIES: Story[] = [
  {
    label: "A CHANCE CONVERSATION",
    title: "TWO PEOPLE. TWO LANGUAGES. ONE CLEAR CONVERSATION.",
    moment:
      "You meet someone who could matter, a partner, a supplier, a new neighbour, but you don't share a language.",
    withRobi:
      "Start a session in seconds, bring them in with a simple phone call, and each of you hears the other in your own language.",
    keep: "A clear summary of what you agreed and who does what next.",
    image: "/assets/images/story-market.jpg",
    alt: "A buyer and a seller with open, friendly gestures at a busy market stall, the seller holding a phone showing the conversation translated into two languages side by side",
  },
  {
    label: "THE LECTURE HALL",
    title: "A lecture that every student can follow.",
    moment:
      "A lecturer teaches in one language while part of the room is still learning it. Some students follow, others fall behind.",
    withRobi:
      "Robi-X translates in real time, so each student hears the lecture in their own language while it happens.",
    keep: "A short overview, a Q&A summary or a brief at the length the student chooses, with the key points in their own language.",
    image: "/assets/images/story-lecture.jpg",
    alt: "A lecturer before a full lecture hall, a foreground laptop showing live translated lecture text and a Q&A summary panel, attentive students around",
  },
  {
    label: "THE SEMINAR",
    title: "A discussion where every voice is captured.",
    moment:
      "A seminar moves quickly. Several people speak, ideas build on each other, and the thread is hard to reconstruct afterwards.",
    withRobi:
      "Robi-X follows the discussion, translates for every participant and keeps the questions, answers and decisions together.",
    keep: "A summary of the discussion with the decisions and action items, and the ability to ask Robi about anything that was said.",
    image: "/assets/images/story-seminar.jpg",
    alt: "A speaker on a seminar stage with a foreground attendee looking up engaged while their phone shows a list titled Key points, Decisions, Next steps",
  },
  {
    label: "A MOMENT AT HOME",
    title: "HELP PARENTS DESCRIBE WHAT REALLY HAPPENED.",
    moment:
      "A baby can't explain what's wrong, and by the time parents speak to a nurse or doctor, the details of a difficult night are blurred.",
    withRobi:
      "As things happen, during a feeding, a sleepless night or a crying episode, parents simply describe out loud what they see and what they try. Robi-X listens.",
    keep: "A clear, timestamped account of what happened, when, and what was tried, ready to share with their healthcare professional.",
    note: "Robi-X does not diagnose or give medical advice. It helps parents describe what happened. Healthcare professionals decide.",
    image: "/assets/images/story-home.jpg",
    alt: "A calm parent at night in soft lamp light holding a baby, a bedside phone showing a timestamped timeline of feeding, crying and sleep",
  },
];

const DETAILS: { label: string; key: "moment" | "withRobi" | "keep" }[] = [
  { label: "The moment", key: "moment" },
  { label: "With Robi-X", key: "withRobi" },
  { label: "What you keep", key: "keep" },
];

export default function UseCasesPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="use_cases.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · USE CASES
          </p>
          <h1 className="heading-condensed mt-5 text-4xl text-foreground md:text-[72px]">
            USE CASES
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Robi-X works inside real conversations. Here are four moments where
            it changes what people take away.
          </p>
        </div>
      </section>

      {/* Four alternating story sections */}
      <div className="mx-auto max-w-7xl px-6">
        {STORIES.map((story, index) => {
          const imageRight = index % 2 === 0;
          return (
            <section
              key={story.label}
              id={`story-${index + 1}`}
              data-ocid={`use_cases.story.${index + 1}`}
              className="scroll-mt-24 border-b border-border/60 py-16 md:py-24"
            >
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div
                  className={
                    imageRight ? "lg:order-1" : "lg:order-2 lg:col-start-2"
                  }
                >
                  <p className="eyebrow text-label">{story.label}</p>
                  <h2 className="heading-condensed mt-4 text-3xl text-foreground md:text-4xl">
                    {story.title}
                  </h2>
                  <dl className="mt-8 space-y-6">
                    {DETAILS.map(({ label, key }) => (
                      <div key={label}>
                        <dt className="font-mono text-xs uppercase tracking-[0.18em] text-label">
                          {label}
                        </dt>
                        <dd className="mt-2 text-base leading-relaxed text-muted-foreground">
                          {story[key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {story.note ? (
                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground/80">
                      {story.note}
                    </p>
                  ) : null}
                </div>

                <div
                  className={
                    imageRight
                      ? "image-frame aspect-[4/3] w-full lg:order-2"
                      : "image-frame aspect-[4/3] w-full lg:order-1 lg:col-start-1 lg:row-start-1"
                  }
                >
                  <img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Medical note + CTA */}
      <section
        data-ocid="use_cases.note.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="surface-card border-l-2 border-l-primary p-6 md:p-8">
          <p className="eyebrow text-label">A NOTE ON RESPONSIBILITY</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground md:text-lg">
            Robi-X is not a medical or legal advisor. It describes and
            summarises. Doctors, teachers and professionals make the decisions
            in their own fields.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={GET_STARTED_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="use_cases.get_started_button"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-semibold uppercase tracking-wide text-primary-foreground shadow-glow-violet transition-smooth hover:brightness-110"
          >
            Get Started
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
