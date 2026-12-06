"use client"

import { useState } from "react"
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react"

const experiences = [
  {
    title: "Full Stack Developer",
    company: "PT Unicorn",
    location: "Ubud, Bali, Indonesia",
    period: "Jun 2026 to Present",
    type: "Full-time",
    responsibilities: [
      "Develops web, mobile, and AI applications for business operations, working with staff and managers to define product flows, test features, and support releases and follow-up improvements.",
      "Channelflow: Worked with staff and managers to define messaging and booking flows, test features with users, and follow up on feedback. Extended an existing inbox across WhatsApp, Instagram, email, and TikTok. The platform handles approximately 17,700 messages and 3,500 bookings per month.",
      "Developed AI messaging and booking features using semantic search, knowledge-base retrieval (RAG), and staff handoff. The AI agent generates an average of about 400 replies per day.",
      "Added WhatsApp voice-note transcription and role-based permissions and worked on message queues, retries, crash handoff, and photo understanding.",
      "Extended an existing Expo Android booking app supporting day, list, and month views, improved analytics and added over-the-air updates.",
      "Built a voice booking agent from the initial concept, defining conversation flows and testing calls. The pilot includes availability checks, booking tools, and caller confirmation before saving a reservation.",
      "PeopleOS: Developed web and mobile features for a platform used by 154 employees for hiring, training, scheduling, GPS clock-in, and leave. Work includes leave requests, approval flows, and leave-tracker exports.",
      "Developed AI interview authoring features and integration fixes, including controls for reviewing the interviewer’s script.",
      "Unicorn CMS: Built a drag-and-drop page builder from the initial concept, defining editor workflows and guiding implementation. Includes 20+ components, device-specific layouts, and version history.",
      "Added website imports, brand-domain publishing, SEO, and tracking, with end-to-end checks in Playwright.",
    ],
    skills: [
      "Next.js",
      "Hono",
      "Mastra",
      "BullMQ",
      "PostgreSQL",
      "Drizzle",
      "React Native (Expo)",
      "LiveKit",
      "Playwright",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "BPSDM Aceh",
    location: "Aceh, Indonesia",
    period: "Sep 2025 to Nov 2025",
    type: "Contract",
    responsibilities: [
      "Built SIKEMAS (sikemasbpsdm.web.id), a complaint management platform with ticket tracking, role-based access, audit logs, and analytics.",
      "Developed an online attendance system with role-based access, one check-in per employee per day, and daily and monthly reports.",
    ],
    skills: ["React", "Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "Website Developer & IT Support",
    company: "Aceh Besar Prosecutor’s Office",
    location: "Aceh Besar, Indonesia",
    period: "2022 to 2024",
    type: "Full-time",
    responsibilities: [
      "Maintained the public WordPress website and produced digital assets, including banners, videos, and infographics.",
      "Provided technical support and troubleshooting for 40+ staff members.",
    ],
    skills: ["WordPress", "Technical Support", "Digital Assets"],
  },
  {
    title: "Office Administrator & IT Support",
    company: "DS&AI Syiah Kuala University",
    location: "Banda Aceh, Indonesia",
    period: "2021",
    type: "Contract",
    responsibilities: [
      "Resolved staff and student IT issues within 24 hours and assisted with digital content.",
    ],
    skills: ["IT Support", "Digital Content"],
  },
  {
    title: "Website Developer",
    company: "AGC-Scopus 2019 (The 2nd Aceh Global Conference)",
    location: "Banda Aceh, Indonesia",
    period: "2019",
    type: "Project",
    responsibilities: [
      "Designed and managed the conference website for 100+ attendees, with live updates during the event.",
    ],
    skills: ["Web Design", "Content Management"],
  },
]

const MOBILE_INITIAL_BULLETS = 3

export function Experience() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({})

  const toggleExpand = (key: string) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section id="experience" className="py-16 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Professional Experience
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            Experience in web, mobile, and AI applications, alongside IT support.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline center line */}
          <div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-1/2 hidden md:block"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => {
            const cardKey = `${exp.company}-${exp.period}`
            const isExpanded = Boolean(expandedCards[cardKey])
            const hasMore = exp.responsibilities.length > MOBILE_INITIAL_BULLETS

            return (
              <div
                key={cardKey}
                className={`relative mb-8 md:mb-14 ${
                  index % 2 === 0
                    ? "md:pr-[50%] md:text-right"
                    : "md:pl-[50%] md:ml-auto"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-0 md:left-1/2 top-8 transform md:-translate-x-1/2 hidden md:flex items-center justify-center z-10"
                  aria-hidden="true"
                >
                  <div className="w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                </div>

                {/* Content Card */}
                <div
                  className={`bg-card rounded-2xl border border-border p-5 sm:p-6 transition-colors hover:border-primary/30 ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  {/* Mobile icon + badge */}
                  <div className="flex items-center gap-3 mb-3 md:hidden">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <Briefcase className="w-4 h-4 text-primary" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-1 text-xs font-medium rounded-lg bg-primary/10 text-primary">
                      {exp.type}
                    </span>
                  </div>

                  <div
                    className={`hidden md:flex items-center gap-3 mb-3 ${
                      index % 2 === 0 ? "justify-end" : "justify-start"
                    }`}
                  >
                    <span className="px-3 py-1 text-xs font-medium rounded-lg bg-primary/10 text-primary">
                      {exp.type}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {exp.title}
                  </h3>

                  <div
                    className={`flex items-center gap-2 mt-1.5 ${
                      index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <Building2 className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-primary font-medium">{exp.company}</span>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-sm text-muted-foreground ${
                      index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-left">
                    {exp.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2.5 text-muted-foreground ${
                          hasMore && !isExpanded && i >= MOBILE_INITIAL_BULLETS
                            ? "hidden md:flex"
                            : "flex"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                        <span className="text-sm leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(cardKey)}
                      aria-expanded={isExpanded}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-secondary px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] md:hidden"
                    >
                      {isExpanded ? (
                        <>
                          <span>Show fewer highlights</span>
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Show all {exp.responsibilities.length} highlights</span>
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}

                  <div
                    className={`flex flex-wrap gap-2 mt-5 ${
                      index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
