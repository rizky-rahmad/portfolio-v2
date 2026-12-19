"use client"

import { MapPin, Phone, Mail, Calendar, Code2, Cpu, Database, Cloud } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function About() {
  const { t } = useLanguage()

  const skills = [
    { key: "aiAgents", category: t.about.skillCategories.aiAgents, icon: Cpu, items: t.about.skillItems.aiAgents },
    { key: "webMobile", category: t.about.skillCategories.webMobile, icon: Code2, items: t.about.skillItems.webMobile },
    { key: "backendData", category: t.about.skillCategories.backendData, icon: Database, items: t.about.skillItems.backendData },
    { key: "infraTesting", category: t.about.skillCategories.infraTesting, icon: Cloud, items: t.about.skillItems.infraTesting },
  ]

  const bioInfo = [
    {
      key: "location",
      icon: MapPin,
      label: t.about.bioLabels.location,
      value: "Ubud, Bali, Indonesia (UTC+8)",
      href: "https://www.google.com/maps/search/Ubud+Bali+Indonesia",
      isExternal: true,
    },
    {
      key: "experience",
      icon: Calendar,
      label: t.about.bioLabels.experience,
      value: t.about.experienceValue,
      href: null,
      isExternal: false,
    },
    {
      key: "email",
      icon: Mail,
      label: t.about.bioLabels.email,
      value: "rizky.business7@gmail.com",
      href: "mailto:rizky.business7@gmail.com",
      isExternal: false,
    },
    {
      key: "phone",
      icon: Phone,
      label: t.about.bioLabels.phone,
      value: "+62 823 6543 4655",
      href: "https://wa.me/6282365434655",
      isExternal: true,
    },
  ]

  return (
    <section id="about" className="py-16 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            {t.about.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.about.subheading}
          </p>
        </div>

        {/* Equal-height 1:1 split spec sheet */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-6 items-stretch">
          {/* Left Card: Concise Background + Quick Facts */}
          <div className="flex flex-col h-full bg-card rounded-2xl border border-primary/35 p-5 sm:p-6 transition-colors hover:border-primary/50">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-medium text-primary mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {t.about.openBadge}
              </span>
              <h3 className="text-xl font-semibold text-foreground mb-2.5">
                {t.about.cardTitle}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                {t.about.bio}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-y-1.5 border-t border-border mt-6 pt-4">
              {bioInfo.map((info) => {
                const inner = (
                  <>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <info.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{info.label}</p>
                      <p className="text-sm font-medium text-foreground break-words group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </>
                )

                return info.href ? (
                  <a
                    key={info.key}
                    href={info.href}
                    target={info.isExternal ? "_blank" : undefined}
                    rel={info.isExternal ? "noopener noreferrer" : undefined}
                    className="group flex min-h-11 items-center gap-2.5 rounded-lg transition-colors hover:text-primary"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={info.key}
                    className="flex min-h-11 items-center gap-2.5"
                  >
                    {inner}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Card: Hairline-divided Technical Stack Spec Sheet */}
          <div className="flex flex-col h-full bg-card rounded-2xl border border-border p-5 sm:p-6 transition-colors hover:border-primary/35">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              {t.about.expertiseTitle}
            </h3>
            <div className="flex flex-col flex-1 justify-between divide-y divide-border/70">
              {skills.map((skillGroup) => (
                <div
                  key={skillGroup.key}
                  className="grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-4 items-start py-4 first:pt-2 last:pb-1"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground sm:pt-1">
                    <skillGroup.icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>{skillGroup.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
