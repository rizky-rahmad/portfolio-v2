"use client"

import { m } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Calendar, MapPin, Award, Lightbulb } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Education() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const education = t.education.items
  const hackathons = t.education.hackathons

  return (
    <section id="education" className="py-16 sm:py-28 relative bg-secondary/20">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            {t.education.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.education.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="flex items-center gap-3 text-xl font-bold text-foreground">
              <GraduationCap className="w-6 h-6 text-primary" aria-hidden="true" />
              {t.education.educationTitle}
            </h3>

            <div className="relative space-y-6">
              {/* Timeline line */}
              <div className="absolute left-4 top-8 bottom-8 w-px bg-border hidden sm:block" aria-hidden="true" />

              {education.map((edu) => (
                <div key={edu.id} className="relative sm:pl-12">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 hidden sm:flex items-center justify-center" aria-hidden="true">
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        edu.current
                          ? "border-primary bg-primary/20"
                          : "border-border bg-card"
                      }`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${
                          edu.current ? "bg-primary" : "bg-muted-foreground"
                        }`}
                      />
                    </div>
                  </div>

                  <div
                    className={`bg-card rounded-2xl border p-5 sm:p-6 transition-colors hover:border-primary/30 ${
                      edu.current ? "border-primary/50" : "border-border"
                    }`}
                  >
                    {edu.current && (
                      <span
                        role="status"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium mb-3"
                      >
                        {t.education.currentlyEnrolled}
                      </span>
                    )}

                    <h4 className="text-lg sm:text-xl font-bold text-foreground">
                      {edu.degree}
                    </h4>
                    <p className="text-primary font-medium mt-1">{edu.institution}</p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>

                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>

                    {edu.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {edu.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons & Languages */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-3 text-xl font-bold text-foreground">
              <Lightbulb className="w-6 h-6 text-primary" aria-hidden="true" />
              {t.education.hackathonsTitle}
            </h3>

            {hackathons.map((hackathon) => (
              <div
                key={hackathon.id}
                className="bg-card rounded-2xl border border-border p-5 sm:p-6 transition-colors hover:border-primary/30"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Award className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg font-bold text-foreground">{hackathon.title}</h4>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                      {hackathon.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {hackathon.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Languages (uses transform scaleX, never animates width) */}
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
              <h4 className="text-lg font-bold text-foreground mb-4">{t.education.languagesTitle}</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{t.education.languages.english}</span>
                    <span className="text-sm text-muted-foreground">{t.education.languages.englishLevel}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <m.div
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 0.85 } : { scaleX: 0.85 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full w-full origin-left bg-primary rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{t.education.languages.indonesian}</span>
                    <span className="text-sm text-muted-foreground">{t.education.languages.indonesianLevel}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <m.div
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : { scaleX: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full w-full origin-left bg-primary rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
