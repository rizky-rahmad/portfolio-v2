"use client"

import { useState, useEffect } from "react"
import { ExternalLink, Github, Layers, FlaskConical, ChevronDown, ChevronUp, FileText, X } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"

const LONG_DESCRIPTION_THRESHOLD = 240

export function Projects() {
  const { t } = useLanguage()
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({})
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null)
  const featuredProjects = t.projects.items
  const activeProject = activeCaseStudyId
    ? featuredProjects.find((p) => p.id === activeCaseStudyId && p.caseStudy)
    : null

  useEffect(() => {
    if (!activeProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCaseStudyId(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeProject])

  const toggleDescription = (id: string) => {
    setExpandedDescriptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="projects" className="py-16 sm:py-28 relative bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            {t.projects.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.projects.subheading}
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-12 sm:space-y-16">
          {featuredProjects
            .filter((p) => p.featured)
            .map((project, index) => {
              const isLong = project.description.length > LONG_DESCRIPTION_THRESHOLD
              const isExpanded = Boolean(expandedDescriptions[project.id])

              return (
                <article
                  key={project.id}
                  className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center"
                >
                  {/* Project Image */}
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-card border border-border transition-colors hover:border-primary/40">
                      <Image
                        src={project.image}
                        alt={t.projects.screenshotAlt(project.title)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span className="text-primary text-sm font-medium">
                        {project.label ?? t.projects.defaultLabel}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                      {project.title}
                    </h3>
                    <p
                      className={`text-muted-foreground leading-relaxed mb-3 ${
                        isLong && !isExpanded ? "line-clamp-4 sm:line-clamp-none" : ""
                      }`}
                    >
                      {project.description}
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleDescription(project.id)}
                        aria-expanded={isExpanded}
                        className="mb-4 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-primary transition-colors hover:underline sm:hidden"
                      >
                        {isExpanded ? (
                          <>
                            <span>{t.projects.showLess}</span>
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <span>{t.projects.readFullOverview}</span>
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-card border border-border text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links (consistent 44px touch targets) */}
                    {(project.demoUrl || project.caseStudy || project.liveUrl || project.githubUrl) && (
                      <div className="flex items-center gap-3 flex-wrap">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                          >
                            <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{t.projects.interactiveDemo}</span>
                          </a>
                        )}
                        {project.caseStudy && (
                          <button
                            type="button"
                            onClick={() => setActiveCaseStudyId(project.id)}
                            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] cursor-pointer"
                          >
                            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{t.projects.caseStudyCta}</span>
                          </button>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                          >
                            <span>{t.projects.liveDemo}</span>
                            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98]"
                          >
                            <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{t.projects.sourceCode}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
        </div>

        {/* More Projects (compact 2-col grid) */}
        {featuredProjects.some((p) => !p.featured) && (
          <div className="mt-16 sm:mt-20">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-6">
              {t.projects.moreProjectsHeading}
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {featuredProjects
                .filter((p) => !p.featured)
                .map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl bg-card border border-border overflow-hidden flex flex-col transition-colors hover:border-primary/40"
                  >
                    <div className="relative aspect-video bg-secondary border-b border-border">
                      <Image
                        src={project.image}
                        alt={t.projects.screenshotAlt(project.title)}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {project.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {(project.liveUrl || project.githubUrl) && (
                        <div className="flex items-center gap-3 flex-wrap">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-3.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                              <span>{t.projects.liveDemo}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-secondary px-3.5 text-xs sm:text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            >
                              <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.projects.sourceCode}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {activeProject?.caseStudy && (
        <div
          onClick={() => setActiveCaseStudyId(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 backdrop-blur-xs p-4 sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-2xl border border-border bg-card p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
              <div className="min-w-0">
                <span className="text-xs font-medium text-primary">
                  {activeProject.label ?? t.projects.defaultLabel}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1 text-xl sm:text-2xl font-semibold text-foreground leading-snug"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseStudyId(null)}
                aria-label={t.projects.closeModal}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-95 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="divide-y divide-border/70 mt-2">
              {(
                [
                  ["problem", t.projects.caseStudyLabels.problem, activeProject.caseStudy.problem],
                  ["approach", t.projects.caseStudyLabels.approach, activeProject.caseStudy.approach],
                  ["guardrails", t.projects.caseStudyLabels.guardrails, activeProject.caseStudy.guardrails],
                  ["outcome", t.projects.caseStudyLabels.outcome, activeProject.caseStudy.outcome],
                ] as const
              ).map(([key, label, body]) => (
                <div key={key} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1.5 sm:gap-4 py-4">
                  <dt className="text-sm font-semibold text-foreground">{label}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{body}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                >
                  <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.projects.interactiveDemo}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
