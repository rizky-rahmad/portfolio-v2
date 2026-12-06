"use client"

import { m } from "framer-motion"
import Image from "next/image"
import { Download, Github, Linkedin, Mail, MessageCircleQuestion } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

// Deterministic positions so SSR and client markup match (no hydration mismatch),
// animated purely via CSS on the compositor thread.
const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 8.3 + 4) % 100,
  duration: 12 + (i % 5) * 3,
  delay: (i % 6) * 1.6,
}))

export function Hero() {
  const { t } = useLanguage()
  const handleOpenChatbot = () => {
    window.dispatchEvent(new CustomEvent("open-rizky-chatbot"))
  }

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay with opacity */}
        <div className="absolute inset-0 bg-background/70" />
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 z-0 opacity-20" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(100, 200, 200, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 200, 200, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating particles (CSS-only, compositor-driven) */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="animate-rise text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
          <span className="text-foreground">{t.hero.greeting}</span>
          <span className="text-primary">Rahmad Rizki</span>
        </h1>

        {/* Measured as the LCP element on mobile: no opacity fade, no delay. */}
        <p className="animate-rise mt-5 sm:mt-6 text-base sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty">
          <span className="text-foreground font-medium">
            {t.hero.roles}
          </span>
          <span className="block mt-2 text-sm sm:text-lg md:text-xl">
            {t.hero.subtitle}
          </span>
        </p>

        {/* CTA Buttons — Primary recruiter action: Ask My AI */}
        <div
          className="animate-fade-up mt-8 sm:mt-10 mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
          style={{ animationDelay: "0.25s" }}
        >
          <m.button
            type="button"
            onClick={handleOpenChatbot}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98] sm:w-auto"
          >
            <MessageCircleQuestion className="h-5 w-5 shrink-0" aria-hidden="true" />
            {t.hero.askAi}
          </m.button>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            <m.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-5 text-sm sm:text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 active:scale-[0.98]"
            >
              {t.hero.viewWork}
            </m.a>
            <m.a
              href="https://drive.google.com/file/d/1eJC581O-3jCJcRirbylo5mdYUhYFhA7a/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-5 text-sm sm:text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 active:scale-[0.98]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.hero.resume}
            </m.a>
          </div>
        </div>

        {/* Social Links */}
        <div
          className="animate-fade-up mt-8 sm:mt-10 flex items-center justify-center gap-3"
          style={{ animationDelay: "0.35s" }}
        >
          {[
            { icon: Github, href: "https://github.com/rizky-rahmad", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/rahmad-rizki/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:rizky.business7@gmail.com", label: "Email" },
          ].map((social) => (
            <m.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary hover:text-primary active:scale-95"
              aria-label={social.label}
            >
              <social.icon className="h-5 w-5" aria-hidden="true" />
            </m.a>
          ))}
        </div>
      </div>
    </section>
  )
}
