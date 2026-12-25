import { CONTACT_EMAIL, GET_STARTED_URL } from "@/components/site/site-content";
import { ArrowRight, ChevronDown, Mail, Play } from "lucide-react";
import { useState } from "react";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.telemeetup.app.twa";

const DEMO_MAILTO =
  "mailto:hello@tmu.ai?subject=Robi-X%20demonstration%20request";

type Step = {
  number: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "CREATE YOUR ACCOUNT",
    description: "Sign up on the TMU · TeleMeetUp platform.",
  },
  {
    number: "02",
    title: "START A SESSION",
    description: "From the app, the web, or by calling someone in.",
  },
  {
    number: "03",
    title: "LET ROBI-X LISTEN",
    description: "Stay in the moment. Robi-X takes care of the rest.",
  },
];

type Faq = {
  question: string;
  answer: string;
};

const FAQS: Faq[] = [
  {
    question: "Does everyone in the conversation need the app?",
    answer:
      "No. People can join from the app, from the web, or with a simple phone call from inside the session.",
  },
  {
    question: "Which languages does Robi-X support?",
    answer:
      "Robi-X works with real-time translation across 100+ languages, so each participant hears the others in their own language.",
  },
  {
    question: "What does Robi-X give me after a conversation?",
    answer:
      "A short overview, a Q&A summary or a brief at the length you choose, with the decisions and action items, in your own language. You can also ask Robi about anything that was said.",
  },
  {
    question: "How is Robi-X different from a general AI chatbot?",
    answer:
      "A chatbot works on text after the conversation. Robi-X works inside the conversation while it happens, for every participant at the same time.",
  },
  {
    question: "Does Robi-X give medical or legal advice?",
    answer:
      "No. Robi-X describes and summarises. Professionals make the decisions in their own fields.",
  },
];

export default function GetStartedPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="bg-background text-foreground">
      {/* Title + intro */}
      <section
        data-ocid="get_started.intro.section"
        className="border-b border-border/60 bg-deep"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="eyebrow text-label">
            <span className="whitespace-nowrap">ROBI-X</span> · GET STARTED
          </p>
          <h1 className="heading-condensed mt-5 max-w-4xl text-4xl text-foreground md:text-[72px]">
            START YOUR FIRST CONVERSATION WITH{" "}
            <span className="whitespace-nowrap">ROBI-X</span>
          </h1>
        </div>
      </section>

      {/* Three numbered steps */}
      <section
        data-ocid="get_started.steps.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li
              key={step.number}
              data-ocid={`get_started.step.${index + 1}`}
              className="surface-card flex flex-col p-6 transition-smooth hover:border-primary/50 md:p-8"
            >
              <span className="font-mono text-5xl font-bold leading-none text-gradient md:text-6xl">
                {step.number}
              </span>
              <h2 className="heading-condensed mt-6 text-xl text-foreground md:text-2xl">
                {step.number === "03" ? (
                  <>
                    LET <span className="whitespace-nowrap">ROBI-X</span> LISTEN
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

      {/* Calls to action */}
      <section
        data-ocid="get_started.cta.section"
        className="border-y border-border/60 bg-deep"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center md:py-24">
          <a
            href={GET_STARTED_URL}
            target="_blank"
            rel="noreferrer noopener"
            data-ocid="get_started.primary_button"
            className="inline-flex items-center justify-center gap-3 rounded-md bg-primary px-12 py-5 text-base font-semibold uppercase tracking-wide text-primary-foreground shadow-glow-violet transition-smooth hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-deep md:px-16 md:py-6 md:text-lg"
          >
            Get Started
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </a>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer noopener"
            data-ocid="get_started.play_store_link"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground underline-offset-4 transition-smooth hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-deep"
          >
            <Play aria-hidden="true" className="h-4 w-4" />
            Android app on Google Play
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section data-ocid="get_started.faq.section" className="section-light">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          <h2 className="heading-condensed text-3xl text-light-foreground md:text-5xl">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="mt-10 divide-y divide-light-foreground/10 border-y border-light-foreground/10">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `get_started.faq.answer.${index + 1}`;
              const buttonId = `get_started.faq.question.${index + 1}`;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      data-ocid={`get_started.faq.toggle.${index + 1}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-light"
                    >
                      <span className="text-base font-semibold text-light-foreground md:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={
                          isOpen
                            ? "h-5 w-5 shrink-0 rotate-180 text-primary transition-smooth"
                            : "h-5 w-5 shrink-0 text-light-muted transition-smooth"
                        }
                      />
                    </button>
                  </h3>
                  {isOpen ? (
                    <section
                      id={panelId}
                      aria-labelledby={buttonId}
                      data-ocid={`get_started.faq.answer.${index + 1}`}
                      className="pb-5 pr-10"
                    >
                      <p className="text-base leading-relaxed text-light-muted">
                        {faq.answer}
                      </p>
                    </section>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Organisation block */}
      <section
        data-ocid="get_started.org.section"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="surface-card border-l-2 border-l-primary p-8 md:p-12">
          <h2 className="heading-condensed text-3xl text-foreground md:text-5xl">
            BRING <span className="whitespace-nowrap">ROBI-X</span> TO YOUR
            ORGANISATION
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Universities, event organisers, associations and businesses can
            start with one use case, a lecture series, a conference or a
            multilingual team, and see the results before going further.
          </p>
          <a
            href={DEMO_MAILTO}
            data-ocid="get_started.demo_button"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-semibold uppercase tracking-wide text-primary-foreground shadow-glow-violet transition-smooth hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Request a Demonstration
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <p
          data-ocid="get_started.contact.line"
          className="mt-10 flex flex-wrap items-center gap-2 text-base text-muted-foreground"
        >
          <Mail aria-hidden="true" className="h-4 w-4 text-accent" />
          Questions or partnerships? Write to us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-ocid="get_started.contact.link"
            className="font-medium text-accent underline-offset-4 transition-smooth hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </div>
  );
}
