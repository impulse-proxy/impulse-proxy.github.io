import {
  ArrowsLeftRight,
  ChartLineUp,
  GitBranch,
  Gauge,
  GithubLogo,
  LockKey,
  ShieldCheck,
  SlidersHorizontal,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const strategies = [
  "Round robin",
  "Random",
  "Consistent hash",
  "Least connections",
  "Latency aware",
  "Sticky CID",
] as const;

const capabilities = [
  {
    icon: GitBranch,
    number: "01",
    title: "Resolve a route",
    description:
      "Match requests by host, path, and method with deterministic precedence, then send them to a named upstream.",
    detail: "Exact and wildcard hosts · segment-aware path prefixes",
  },
  {
    icon: ArrowsLeftRight,
    number: "02",
    title: "Choose a ready backend",
    description:
      "Balance across healthy backends, account for backend weights where supported, and keep membership tied to runtime generations.",
    detail: "Six strategy families · active health checks · DNS discovery",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Apply explicit policy",
    description:
      "Compile selected policy plugins into the binary. Minimal and custom builds reject configurations that require unavailable plugins.",
    detail: "API key and JWT auth · external auth · quota · scoped limits",
  },
  {
    icon: Gauge,
    number: "04",
    title: "Control failure behavior",
    description:
      "Separate overload protection from backend failure handling with admission controls, retries, circuit breakers, and brownout policy.",
    detail: "Bounded request and response memory · optional cache and gzip compression",
  },
] as const;

const signals = [
  { icon: ChartLineUp, title: "Traffic", detail: "Prometheus metrics and structured logs" },
  { icon: SlidersHorizontal, title: "Runtime", detail: "Control API views and generations" },
  { icon: LockKey, title: "Changes", detail: "Auditable operator actions" },
] as const;

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(62,111,77,0.14),transparent_34%),linear-gradient(to_bottom,transparent,rgba(0,0,0,0.025))] dark:bg-[radial-gradient(ellipse_at_78%_18%,rgba(62,111,77,0.18),transparent_34%)]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:py-28">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <Link
              href={siteConfig.links.status}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Open source <span aria-hidden="true">·</span> {siteConfig.maturity} <span aria-hidden="true">·</span> Controlled rollout
            </Link>
            <h1 className="mt-8 max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-[4.4rem]">
              <span className="lg:block">Keep API traffic</span>{" "}
              <span className="lg:block">predictable under pressure.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
              Impulse is an edge runtime for routing, policy, and backend resilience. Put it in front of the services you already run, then see how traffic and backends respond.
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href={siteConfig.links.quickstart}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "cta", className: "shadow-[0_10px_30px_rgba(0,0,0,0.14)]" })}
              >
                Read the quickstart
              </Link>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "cta", className: "bg-background/75 backdrop-blur" })}
              >
                <GithubLogo aria-hidden="true" className="size-4" weight="fill" /> View source
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">The edge runtime</p>
              <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                One place to make traffic decisions.
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Ingress, routing, policy, backend selection, and operator signals share one runtime with explicit ownership and failure behavior.
              </p>
              <Link
                href={siteConfig.links.architecture}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex rounded-sm text-sm font-semibold underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Read the runtime architecture
              </Link>
            </div>

            <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
              {capabilities.map(({ icon: Icon, number, title, description, detail }) => (
                <article key={number} className="border-t border-border pt-5">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <Icon aria-hidden="true" className="size-5" />
                    <span className="font-mono text-xs tabular-nums">{number}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">{title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted-foreground">{description}</p>
                  <p className="mt-4 text-sm leading-6 text-foreground/80">{detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-24 grid gap-10 border-t border-border pt-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Backend selection</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em]">Choose a strategy for each upstream.</h3>
            </div>
            <div>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3" aria-label="Load balancing strategies">
                {strategies.map((strategy) => (
                  <li key={strategy} className="border-b border-border/70 pb-3 text-base text-foreground/85">{strategy}</li>
                ))}
              </ul>
              <p className="mt-5 max-w-3xl text-sm leading-6 text-muted-foreground">
                Round robin and random also support backend weights. The runtime includes active health checks, generation-owned DNS discovery with last-known-good membership, and pooled upstream connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="protocols" className="border-y border-border bg-muted/25 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Protocol support</p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Production ingress, with HTTP/3 clearly marked experimental.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Both ingress paths feed the shared edge request service. Existing backends continue to use HTTP/1.1 or HTTP/2.
            </p>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
            <article className="border-t-2 border-foreground pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Production</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Pingora HTTP/1.1 + HTTP/2</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                TCP ingress with TLS and ALPN, plus downstream and upstream mutual TLS support.
              </p>
            </article>
            <article className="border-t-2 border-dashed border-muted-foreground/50 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Experimental</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">HTTP/3 over QUIC</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                UDP ingress using QUIC. Treat it as an independent evaluation path and review the current runtime limitations before deployment.
              </p>
            </article>
          </div>
          <Link
            href={siteConfig.links.status}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-sm text-sm font-semibold underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Review current runtime capabilities and status
          </Link>
        </div>
      </section>

      <section id="operations" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Operate deliberately</p>
              <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                Changes and outcomes stay visible.
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Validated YAML becomes an immutable runtime generation. The Control API exposes runtime state and staged operations for validation, preview, activation, and rollback.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={siteConfig.links.observability} target="_blank" rel="noopener noreferrer" className="rounded-sm text-sm font-semibold underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Observability guide</Link>
                <Link href={siteConfig.links.observabilityControl} target="_blank" rel="noopener noreferrer" className="rounded-sm text-sm font-semibold underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Control API configuration</Link>
              </div>
            </div>

            <div>
              <div className="grid gap-7 sm:grid-cols-3">
                {signals.map(({ icon: Icon, title, detail }) => (
                  <div key={title} className="border-t border-border pt-5">
                    <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
                    <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-10 border-t border-border pt-6 text-base leading-7 text-muted-foreground">
                The runtime also emits optional OTLP traces and audit events, and the repository ships example Grafana dashboards, Prometheus recording rules and alerts, and SLO definitions to adapt to your deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-neutral-950 text-white dark:bg-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-9 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/50">Start with one service</p>
            <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Put the edge in front of a backend you already run.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/65">Begin with the quickstart, then review the deployment guidance and current limitations before rollout.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href={siteConfig.links.quickstart} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "inverted", size: "cta" })}>Read the quickstart</Link>
            <Link href={siteConfig.links.releases} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "inverted-outline", size: "cta" })}>View releases</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
