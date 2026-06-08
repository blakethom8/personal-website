import type { Metadata } from "next";
import Link from "next/link";
import { PageBackground } from "@/components/PageBackground";
import { Panel } from "@/components/Panel";
import { backgrounds } from "@/lib/backgrounds";

export const metadata: Metadata = {
  title: "Agent Enablement & Audits",
  description:
    "Consulting services for teams adopting Codex, Claude Code, and agentic workplace tools.",
};

const services = [
  {
    label: "01",
    title: "Workspace Onboarding",
    text: "Map the folders, systems, language, permissions, data sources, and recurring questions a new agent user needs before the tools become useful.",
    bullets: [
      "Environment setup for Codex, Claude Code, and local tooling",
      "Workspace map with named systems, folders, and workflows",
      "Reusable context packs for common tasks",
    ],
  },
  {
    label: "02",
    title: "Usage & Log Audits",
    text: "Review agent activity and turn the raw record into practical recommendations around cost, quality, risk, and missed automation opportunities.",
    bullets: [
      "Session and output review",
      "Spend, rework, and time-savings analysis",
      "Recommendations for prompts, tools, approvals, and workflow design",
    ],
  },
  {
    label: "03",
    title: "Workflow Implementation",
    text: "Build the lightweight applications, dashboards, playbooks, and review loops that let teams reuse what worked instead of repeating one-off chats.",
    bullets: [
      "Agent-ready playbooks and prompt routes",
      "Review and approval checkpoints",
      "Small internal web apps for context, intake, and audit review",
    ],
  },
];

const auditSignals = [
  "Where users are spending the most tokens and time",
  "Which workflows repeatedly fail from missing context",
  "What tasks should be converted into reusable playbooks",
  "Which actions need human approval before write, send, deploy, or delete",
  "Where onboarding friction is slowing adoption",
  "How agent output quality changes after better context and examples",
];

const process = [
  {
    step: "Discover",
    text: "Interview users, inspect the workspace, understand the recurring work, and identify where agents are already helping or creating friction.",
  },
  {
    step: "Instrument",
    text: "Collect logs, outputs, prompts, tool calls, folder maps, and data-source context with clear boundaries around privacy and sensitive systems.",
  },
  {
    step: "Improve",
    text: "Create context packs, workflow templates, approval rules, and practical recommendations the team can use immediately.",
  },
  {
    step: "Enable",
    text: "Train the users, review real sessions with them, and help the team build a durable operating rhythm around the tools.",
  },
];

export default function AgentEnablementPage() {
  return (
    <>
      <PageBackground src={backgrounds.work} alt="Mountain landscape" priority />

      <div className="flex flex-col gap-4 pb-5 pt-5">
        <Panel>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:items-start">
            <div>
              <p className="label-mono mb-2">agent enablement</p>
              <h1 className="max-w-[880px] font-serif text-2xl md:text-3xl lg:text-4xl">
                Help your team use Codex and Claude like real workplace tools.
              </h1>
              <div className="mt-4 max-w-[78ch] content-body text-fg-muted">
                <p className="font-medium text-fg">
                  Most teams do not need another abstract AI strategy deck. They
                  need their environment set up, their work context named, their
                  agent sessions reviewed, and their best workflows made
                  repeatable.
                </p>
                <p>
                  I work with teams adopting Codex, Claude Code, and similar
                  agentic applications. The service is practical: onboard users,
                  map their workspace, audit usage, recommend improvements, and
                  build small internal tools that make the workflow easier to
                  run, review, and trust.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/contact"
                  className="rounded border border-accent bg-accent px-3 py-2 font-mono text-[12px] font-semibold text-[#fff] no-underline hover:bg-accent-hover hover:text-[#fff]"
                  style={{ color: "#fff" }}
                >
                  start a conversation
                </Link>
                <a
                  href="#services"
                  className="rounded border border-border bg-bg-panel px-3 py-2 font-mono text-[12px] font-semibold text-fg-muted no-underline hover:border-accent-muted hover:text-accent"
                >
                  view services
                </a>
              </div>
            </div>

            <div className="rounded border border-border-light bg-bg-panel-hover/50 p-4">
              <p className="label-mono mb-3">best fit</p>
              <ul className="space-y-2 text-[13px] leading-[1.55] text-fg-muted">
                <li>Teams piloting Codex, Claude Code, Cursor, or ChatGPT for real work</li>
                <li>Leaders who need an audit trail and ROI story before expanding usage</li>
                <li>New hires who need to learn the workspace, data, and local language quickly</li>
                <li>Operators who want agent help without losing control of quality or risk</li>
              </ul>
            </div>
          </div>
        </Panel>

        <Panel as="section" id="services">
          <p className="label-mono mb-3">services</p>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex flex-col rounded border border-border-light p-4"
              >
                <span className="inline-flex self-start rounded border border-accent/20 bg-accent-light/30 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                  {service.label}
                </span>
                <h2 className="mt-3 font-sans text-[17px] font-semibold leading-tight text-fg">
                  {service.title}
                </h2>
                <p className="mt-2 text-[13px] leading-[1.65] text-fg-muted">
                  {service.text}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 border-t border-border-light pt-3 pl-4 text-[12px] leading-[1.55] text-fg-muted">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Panel>

        <Panel as="section">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="label-mono mb-3">audit focus</p>
              <h2 className="font-serif text-2xl md:text-3xl">
                The logs are more valuable than they look.
              </h2>
              <div className="mt-4 content-body text-fg-muted">
                <p>
                  Agent logs show where people get stuck, where context is
                  missing, where the model is doing duplicate work, and where a
                  prompt should become a workflow. The goal is not surveillance.
                  The goal is to help teams save time, reduce rework, and build
                  confidence in the places where agents are genuinely useful.
                </p>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {auditSignals.map((signal) => (
                <div
                  key={signal}
                  className="rounded border border-border-light bg-bg-panel-hover/40 p-3 text-[13px] leading-[1.55] text-fg-muted"
                >
                  {signal}
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel as="section">
          <p className="label-mono mb-3">onboarding model</p>
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="content-body text-fg-muted">
              <p className="font-medium text-fg">
                Good onboarding is a context problem.
              </p>
              <p>
                A new user needs names for the workspace: where the files live,
                what the systems are called, which data source is trusted, how
                the team asks questions, what output format is acceptable, and
                when the agent should stop and ask for review.
              </p>
              <p>
                That becomes a living context profile: part map, part training
                guide, part agent instruction set. It is useful for people and
                useful for the machine.
              </p>
            </div>
            <div className="rounded border border-border-light p-4">
              <p className="label-mono mb-3">context profile</p>
              <div className="grid gap-2 text-[13px] leading-[1.55] text-fg-muted sm:grid-cols-2">
                <ContextItem label="Places" text="Folders, drives, apps, databases, dashboards." />
                <ContextItem label="Language" text="Acronyms, metrics, naming conventions, team shorthand." />
                <ContextItem label="Questions" text="Recurring requests and the accepted way to answer them." />
                <ContextItem label="Rules" text="Permissions, review gates, privacy boundaries, escalation points." />
                <ContextItem label="Examples" text="Strong outputs, weak outputs, correction history, reusable prompts." />
                <ContextItem label="Tools" text="Codex, Claude Code, SQL, browser, scripts, internal apps." />
              </div>
            </div>
          </div>
        </Panel>

        <Panel as="section">
          <p className="label-mono mb-3">engagement flow</p>
          <div className="grid gap-3 md:grid-cols-4">
            {process.map((item, index) => (
              <article
                key={item.step}
                className="rounded border border-border-light p-4"
              >
                <span className="font-mono text-[11px] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 font-sans text-[16px] font-semibold text-fg">
                  {item.step}
                </h2>
                <p className="mt-2 text-[13px] leading-[1.65] text-fg-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel as="section">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="label-mono mb-2">next step</p>
              <h2 className="font-serif text-2xl md:text-3xl">
                Start with one workflow and one real team.
              </h2>
              <p className="mt-3 max-w-[72ch] text-[14px] leading-[1.65] text-fg-muted">
                A useful first engagement is narrow: pick one team, one
                high-friction workflow, and the agent sessions already happening
                around it. Then turn that into a repeatable operating model.
              </p>
            </div>
            <Link
              href="/contact"
              className="self-start rounded border border-accent bg-accent px-3 py-2 font-mono text-[12px] font-semibold text-[#fff] no-underline hover:bg-accent-hover hover:text-[#fff] md:self-center"
              style={{ color: "#fff" }}
            >
              contact
            </Link>
          </div>
        </Panel>
      </div>
    </>
  );
}

function ContextItem({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded border border-border-light bg-bg-panel-hover/40 p-3">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
        {label}
      </p>
      <p className="mt-1">{text}</p>
    </div>
  );
}
