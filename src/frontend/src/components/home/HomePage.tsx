import { GET_STARTED_URL } from "@/components/site/site-content";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  Globe2,
  Home,
  Languages,
  MessageCircleQuestion,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const HERO_IMAGE = "/assets/images/hero-cafe.jpg";

const HELPS_CARDS = [
  {
    title: "A CHANCE CONVERSATION",
    line: "Two people, two languages, one clear conversation.",
  },
  {
    title: "THE LECTURE HALL",
    line: "A lecture that every student can follow in their own language.",
  },
  {
    title: "THE SEMINAR",
    line: "A discussion where every voice is captured and understood.",
  },
  {
    title: "A MOMENT AT HOME",
    line: "Help parents describe what really happened, clearly and accurately.",
  },
];

const DELIVERS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Real-time translation",
    description:
      "Each participant hears the others in their own language, across 100+ languages.",
    icon: Languages,
  },
  {
    title: "A summary in your language",
    description:
      "A short overview, a Q&A summary or a brief at the length you choose.",
    icon: FileText,
  },
  {
    title: "Decisions and action items",
    description:
      "What was decided and what happens next, written down for everyone.",
    icon: CheckCircle2,
  },
  {
    title: "Ask Robi",
    description:
      "Ask about anything that was said, and get the answer in your own language.",
    icon: MessageCircleQuestion,
  },
];

const FLOW_STEPS = [
  { number: "01", label: "The conversation starts" },
  { number: "02", label: "Robi-X listens" },
  { number: "03", label: "Everyone hears it in their own language" },
  { number: "04", label: "Robi-X prepares the summary" },
  { number: "05", label: "People decide what to keep, share or act on" },
];

const NUMBERS = [
  { value: "100+", label: "Languages" },
  { value: "Any phone", label: "Can join the conversation" },
  {
    value: "Every participant",
    label: "Receives the summary in their own language",
  },
];

const MOMENTS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "EDUCATION",
    description:
      "Lectures, seminars and study groups where every student follows in their own language.",
    icon: BookOpen,
  },
  {
    title: "EVENTS",
    description:
      "Conferences and meetups where every attendee leaves with the same summary.",
    icon: CalendarDays,
  },
  {
    title: "FAMILIES",
    description:
      "Conversations at home where everyone is included, whatever language they speak.",
    icon: Home,
  },
  {
    title: "BUSINESS",
    description:
      "Multilingual teams and client calls where nothing decided is lost.",
    icon: Building2,
  },
  {
    title: "COMMUNITIES",
    description: "Associations and local groups where every voice is captured.",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* 1. Thin top strip */}
      <div
        data-ocid="home.top_strip"
        className="border-b border-border/60 bg-deep"
      >
        <p className="mx-auto max-w-7xl px-6 py-2.5 text-center font-mono text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground sm:text-xs">
          AI-ASSISTED · HUMAN-LED · BUILT FOR REAL CONVERSATIONS
        </p>
      </div>

      {/* 2. Hero */}
      <section
        data-ocid="home.hero.section"
        className="relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up">
            <p className="eyebrow text-label">
              THE AI THAT JOINS THE CONVERSATION
            </p>
            <h1 className="heading-condensed mt-5 max-w-[13ch] text-5xl text-foreground md:text-[64px]">
              BE IN THE MOMENT.
              <br />
              <span className="whitespace-nowrap">ROBI-X</span>
              <br />
              REMEMBERS IT.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Robi-X joins the conversation as it happens. It listens,
              translates across 100+ languages, and gives every participant a
              clear summary in their own language. It assists. People decide.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/get-started"
                data-ocid="home.hero.get_started_button"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-semibold uppercase tracking-wide text-primary-foreground shadow-glow-violet transition-smooth hover:brightness-110"
              >
                Get Started
              </Link>
              <Link
                to="/use-cases"
                data-ocid="home.hero.explore_button"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border px-8 text-sm font-semibold uppercase tracking-wide text-foreground transition-smooth hover:border-accent hover:text-accent"
              >
                Explore Use Cases
              </Link>
            </div>
          </div>

          <div className="image-frame aspect-[4/3] w-full animate-fade-up">
            <img
              src={HERO_IMAGE}
              alt="Two people of different backgrounds smiling face to face at a café table, a phone between them showing live captions in two languages with a small Robi-X label"
              loading="lazy"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* 3. WHERE ROBI-X HELPS */}
      <section
        data-ocid="home.helps.section"
        className="border-t border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <h2 className="heading-condensed text-3xl text-foreground md:text-5xl">
            WHERE <span className="whitespace-nowrap">ROBI-X</span> HELPS
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HELPS_CARDS.map((card, index) => (
              <li key={card.title}>
                <Link
                  to="/use-cases"
                  hash={`story-${index + 1}`}
                  data-ocid={`home.helps.card.${index + 1}`}
                  className="group flex h-full flex-col justify-between rounded-lg border border-border bg-card p-6 transition-smooth hover:border-primary/50"
                >
                  <div>
                    <span className="font-mono text-xs text-accent">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.line}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    Read the story
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. WHAT ROBI-X DELIVERS */}
      <section data-ocid="home.delivers.section" className="section-light">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <h2 className="heading-condensed text-3xl text-light-foreground md:text-5xl">
            WHAT <span className="whitespace-nowrap">ROBI-X</span> DELIVERS
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERS.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="rounded-lg border border-light-foreground/10 bg-light p-6 transition-smooth hover:border-primary/50"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-light-foreground/10 bg-light text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-light-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-light-muted">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. HOW A CONVERSATION FLOWS WITH ROBI-X */}
      <section
        data-ocid="home.flow.section"
        className="border-y border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <h2 className="heading-condensed max-w-3xl text-3xl text-foreground md:text-5xl">
            HOW A CONVERSATION FLOWS WITH{" "}
            <span className="whitespace-nowrap">ROBI-X</span>
          </h2>
          <ol className="mt-12 flex flex-col items-stretch gap-2 lg:flex-row lg:items-start lg:gap-0">
            {FLOW_STEPS.map((step, index) => {
              const isViolet = index % 2 === 0;
              return (
                <li
                  key={step.number}
                  className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-start"
                >
                  <div className="flex flex-1 flex-col items-center px-2 text-center">
                    <span
                      className={
                        isViolet
                          ? "inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/60 font-mono text-sm font-semibold text-primary"
                          : "inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/60 font-mono text-sm font-semibold text-accent"
                      }
                    >
                      {step.number}
                    </span>
                    <p className="mt-4 max-w-[12rem] text-sm font-medium leading-snug text-foreground">
                      {step.label}
                    </p>
                  </div>
                  {index < FLOW_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 items-center justify-center py-2 lg:mt-3 lg:py-0"
                    >
                      <ArrowDown
                        className={
                          isViolet
                            ? "h-5 w-5 text-accent lg:hidden"
                            : "h-5 w-5 text-primary lg:hidden"
                        }
                      />
                      <ArrowRight
                        className={
                          isViolet
                            ? "hidden h-5 w-5 text-accent lg:block"
                            : "hidden h-5 w-5 text-primary lg:block"
                        }
                      />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. Numbers bar */}
      <section data-ocid="home.numbers.section" className="bg-deep">
        <dl className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {NUMBERS.map((item) => (
            <div
              key={item.value}
              className="flex flex-col items-center px-4 text-center"
            >
              <dt className="heading-condensed text-3xl text-foreground md:text-4xl">
                {item.value}
              </dt>
              <dd className="mt-2 text-sm text-muted-foreground">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 7. ONE ASSISTANT. MANY MOMENTS. */}
      <section
        data-ocid="home.moments.section"
        className="mx-auto max-w-7xl px-6 py-20 md:py-28"
      >
        <h2 className="heading-condensed text-3xl text-foreground md:text-5xl">
          ONE ASSISTANT. MANY MOMENTS.
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {MOMENTS.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="group rounded-lg border border-border bg-card p-6 transition-smooth hover:border-primary/50"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background text-primary transition-smooth group-hover:text-accent">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-sm font-bold uppercase tracking-wide text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Violet strip */}
      <section data-ocid="home.assists.section" className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p className="heading-condensed text-3xl text-primary-foreground md:text-5xl">
            Robi-X assists. People decide.
          </p>
        </div>
      </section>
    </div>
  );
}
