import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ExternalLink, MessagesSquare, Users, LayoutTemplate, Sparkles, MoonStar, ClipboardList } from "lucide-react"
import { Navbar } from "@/components/portfolio/navbar"
import { Footer } from "@/components/portfolio/footer"

export const metadata: Metadata = {
  title: "Interactive Demos | Rahmad Rizki",
  description:
    "Playable mock prototypes of shipped projects: Channelflow, PeopleOS, and Unicorn CMS, plus live links to deployed projects.",
}

const demos = [
  {
    slug: "channelflow",
    icon: MessagesSquare,
    title: "Channelflow",
    description: "Omnichannel AI inbox, booking wizard, staff board, and live voice agent.",
    tries: ["AI inbox", "Booking", "Mobile board", "Voice"],
  },
  {
    slug: "peopleos",
    icon: Users,
    title: "PeopleOS",
    description: "HR dashboard, two-step leave approvals, GPS clock-in, and hiring board.",
    tries: ["Leave approval", "Clock-in", "Hiring"],
  },
  {
    slug: "unicorn-cms",
    icon: LayoutTemplate,
    title: "Unicorn CMS",
    description: "Visual page builder with device layouts, drag reorder, and version history.",
    tries: ["Add blocks", "Device preview", "Undo/Redo"],
  },
]

const liveSites = [
  {
    href: "https://apply-mate-ai-nine.vercel.app",
    icon: Sparkles,
    title: "ApplyMate AI",
    description: "Matches a résumé against a job posting with a tailored cover letter.",
  },
  {
    href: "https://barakah-qurban.vercel.app",
    icon: MoonStar,
    title: "Barakah Qurban",
    description: "Responsive landing page for a Qurban cattle provider.",
  },
  {
    href: "https://sikemasbpsdm.web.id",
    icon: ClipboardList,
    title: "SIKEMAS",
    description: "Complaint management platform with ticket tracking, RBAC, and analytics.",
  },
]

export default function DemosPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-26 sm:pb-16">
        <Link
          href="/#projects"
          className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <h1 className="mt-1 text-2xl sm:text-4xl font-bold text-foreground text-balance">
          Interactive demos
        </h1>
        <p className="mt-1.5 text-muted-foreground text-sm sm:text-base max-w-xl text-pretty">
          Playable browser prototypes with fictional data, no account needed.
        </p>

        <section className="mt-6 sm:mt-8" aria-labelledby="prototypes-heading">
          <h2 id="prototypes-heading" className="text-lg sm:text-2xl font-bold text-foreground text-balance">
            Playable prototypes
          </h2>
          <div className="mt-3 sm:mt-4 grid gap-4 md:grid-cols-3">
            {demos.map((demo) => (
              <Link
                key={demo.slug}
                href={`/demos/${demo.slug}`}
                className="group rounded-2xl bg-card border border-border p-4 sm:p-5 hover:border-primary/40 transition-colors flex flex-col"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <demo.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                    {demo.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed flex-1">
                  {demo.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {demo.tries.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <span className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-primary font-semibold text-sm">
                  <span>Open demo</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 sm:mt-12" aria-labelledby="live-sites-heading">
          <h2 id="live-sites-heading" className="text-lg sm:text-2xl font-bold text-foreground text-balance">
            Live sites
          </h2>
          <div className="mt-3 sm:mt-4 grid gap-4 md:grid-cols-3">
            {liveSites.map((site) => (
              <a
                key={site.href}
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-card border border-border p-4 sm:p-5 hover:border-primary/40 transition-colors flex flex-col"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <site.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                    {site.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed flex-1">
                  {site.description}
                </p>
                <span className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-primary font-semibold text-sm">
                  <span>Visit live site</span>
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
