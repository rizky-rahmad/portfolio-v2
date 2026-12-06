"use client"

import { useState } from "react"
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const MOBILE_INITIAL_BULLETS = 3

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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            {t.experience.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.experience.subheading}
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
            const cardKey = exp.id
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
                          <span>{t.experience.showFewer}</span>
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>{t.experience.showAll(exp.responsibilities.length)}</span>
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
