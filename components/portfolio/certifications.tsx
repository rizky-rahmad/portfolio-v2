"use client"

import { m, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Award, ExternalLink, Calendar, CheckCircle2, X, ZoomIn } from "lucide-react"
import Image from "next/image"

const featuredCertification = {
  title: "Microsoft Certified: Azure AI Fundamentals AI-900",
  issuer: "Microsoft",
  date: "Mar 2026",
  description:
    "Demonstrated foundational knowledge of machine learning (ML) and artificial intelligence (AI) concepts and related Microsoft Azure services.",
  skills: ["Artificial Intelligence", "Machine Learning", "Azure Cognitive Services", "Computer Vision"],
  image: "/images/certificates/azure_ai900.jpg",
  credentialUrl: "https://www.credly.com/badges/eaf57898-688e-412f-a1c0-557491c336f5/linked_in_profile",
}

const otherCertifications = [
  {
    title: "AI Productivity and AI API Integration for Developers",
    issuer: "Hacktiv8",
    date: "2026",
    image: "/images/certificates/gen-ai-hacktiv8.jpg",
  },
  {
    title: "From Code to Cloud: Building and Deploying REST APIs with Google Cloud",
    issuer: "Google Developer Group",
    date: "2026",
    image: "/images/certificates/Sertifikat_Tech_Talk_2.jpg",
  },
  {
    title: "Fullstack Web Development Bootcamp",
    issuer: "Udemy",
    date: "2025",
    image: "/images/certificates/sertifikat_udemy.jpg",
  },
]

export function Certifications() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedImage) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedImage])

  return (
    <section id="certifications" className="py-16 sm:py-28 relative bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Licenses &amp; Certifications
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            Continuous learning and professional validations to stay ahead in the tech industry.
          </p>
        </div>

        {/* Featured Certification (Azure AI-900) */}
        <div className="mb-12 md:mb-16">
          <div className="relative rounded-2xl overflow-hidden bg-card border border-primary/25">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center p-5 sm:p-8 relative z-10">
              <div className="order-2 md:order-1">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-primary font-medium text-sm">
                    Latest achievement
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 leading-tight">
                  {featuredCertification.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="font-medium text-foreground">{featuredCertification.issuer}</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {featuredCertification.date}
                  </span>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-5">
                  {featuredCertification.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredCertification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-secondary-foreground"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>

                {featuredCertification.credentialUrl !== "#" && (
                  <a
                    href={featuredCertification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                  >
                    <span>Show Credential</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Featured Certificate Image - Accessible button */}
              <button
                type="button"
                onClick={() => setSelectedImage(featuredCertification.image)}
                aria-label={`View full certificate: ${featuredCertification.title}`}
                className="order-1 md:order-2 relative block w-full aspect-[4/3] rounded-xl overflow-hidden border border-border bg-muted/30 group cursor-pointer text-left transition-colors hover:border-primary/40"
              >
                <Image
                  src={featuredCertification.image}
                  alt={featuredCertification.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-background/85 border border-border text-foreground opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-5 h-5" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Other Training & Webinars Grid */}
        <div>
          <div className="mb-8 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-semibold text-foreground">Memulai Pemrograman dengan Python</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">Dicoding Indonesia, Jun 2026 to Jun 2029</p>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-6">Training &amp; Webinars</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherCertifications.map((cert) => (
              <article
                key={cert.title}
                className="group flex flex-col text-left bg-card rounded-2xl border border-border overflow-hidden transition-colors hover:border-primary/40"
              >
                <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedImage(cert.image)}
                    aria-label={`View full certificate: ${cert.title}`}
                    className="absolute bottom-2.5 right-2.5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-background/90 border border-border text-foreground transition-colors hover:border-primary/50 hover:text-primary active:scale-95 cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-5 w-full">
                  <h4 className="text-base font-bold text-foreground mb-3">
                    {cert.title}
                  </h4>
                  <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-border/60">
                    <span className="text-xs font-medium text-muted-foreground">{cert.issuer}</span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-lg">{cert.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Pop-up */}
      <AnimatePresence>
        {selectedImage && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 md:p-10 cursor-zoom-out"
          >
            <m.div
              role="dialog"
              aria-label="Certificate full view"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative max-w-5xl max-h-[90dvh] bg-card rounded-2xl overflow-hidden border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-background/90 text-foreground border border-border transition-colors hover:bg-secondary active:scale-95"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative w-full h-full flex items-center justify-center p-2 bg-muted/20">
                <Image
                  src={selectedImage}
                  alt="Certificate full view"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 768px) 100vw, 1024px"
                  className="object-contain max-w-full max-h-[84dvh] rounded-lg"
                  quality={90}
                  priority
                />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
