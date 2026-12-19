"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, MapPin, Building2, CheckCircle2, ChevronDown, ChevronUp, FlaskConical } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const MOBILE_INITIAL_PROJECTS = 2

export function Experience() {
  const { t } = useLanguage()
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({})
  const experiences = t.experience.items

  const toggleExpand = (key: string) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section id="experience" className="py-16 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            {t.experience.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.experience.subheading}
          </p>
        </div>

        {/* Single-Rail Left Timeline (consistent with Education) */}
        <div className="relative max-w-5xl mx-auto space-y-6">
          {/* Vertical rail line */}
          <div
            className="absolute left-3.5 top-7 bottom-7 w-px bg-border hidden sm:block"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => {
            const isCurrent = index === 0
            const cardKey = exp.id
            const isExpanded = Boolean(expandedCards[cardKey])
            const hasProjectGroups = Boolean(exp.projects && exp.projects.length > 0)
            const projectCount = exp.projects?.length ?? 0
            const hasMoreProjects = hasProjectGroups && projectCount > MOBILE_INITIAL_PROJECTS

            return (
              <article key={cardKey} className="relative sm:pl-12">
                {/* Timeline node */}
                <div
                  className="absolute left-0 top-6 hidden sm:flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center bg-card ${
                      isCurrent ? "border-primary" : "border-border"
                    }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        isCurrent ? "bg-primary" : "bg-muted-foreground"
                      }`}
                    />
                  </div>
                </div>

                {/* Role Card */}
                <div
                  className={`bg-card rounded-2xl border p-5 sm:p-7 transition-colors hover:border-primary/40 ${
                    isCurrent ? "border-primary/40" : "border-border"
                  }`}
                >
                  {/* Card Header (always left-aligned) */}
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-border/60">
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Building2 className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="text-primary font-medium">{exp.company}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-lg shrink-0 ${
                        isCurrent
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {exp.type}
                    </span>
                  </div>

                  {/* Body: 2x2 Sub-project Grid for multi-product role, or compact bullet list */}
                  {hasProjectGroups && exp.projects ? (
                    <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-6">
                      {exp.projects.map((proj, pIdx) => (
                        <div
                          key={proj.name}
                          className={
                            hasMoreProjects && !isExpanded && pIdx >= MOBILE_INITIAL_PROJECTS
                              ? "hidden md:block"
                              : "block"
                          }
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="text-sm font-semibold text-foreground">
                              {proj.name}
                            </h4>
                            {proj.demoUrl && (
                              <Link
                                href={proj.demoUrl}
                                className="inline-flex items-center gap-1 rounded-md border border-primary/35 px-2 py-0.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                              >
                                <FlaskConical className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Demo</span>
                              </Link>
                            )}
                          </div>
                          <ul className="space-y-2">
                            {proj.points.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-muted-foreground"
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-primary shrink-0 mt-1"
                                  aria-hidden="true"
                                />
                                <span className="text-sm leading-relaxed">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-4 space-y-2">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-muted-foreground"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span className="text-sm leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {hasMoreProjects && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(cardKey)}
                      aria-expanded={isExpanded}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-secondary px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] md:hidden"
                    >
                      {isExpanded ? (
                        <>
                          <span>{t.experience.showFewer}</span>
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>{t.experience.showAllProjects(projectCount)}</span>
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}

                  {/* Skills */}
                  {exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border/50">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
