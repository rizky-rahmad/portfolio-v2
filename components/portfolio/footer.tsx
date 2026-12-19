"use client"

import { Github, Linkedin, Instagram, Mail, Heart, ArrowUp } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/rizky-rahmad",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rahmad-rizki/",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/rrizki912/",
    label: "Instagram",
  },
  {
    icon: Mail,
    href: "mailto:rizky.business7@gmail.com",
    label: "Email",
  },
]

const QUICK_LINK_HREFS = [
  { key: "about", href: "#about" },
  { key: "education", href: "#education" },
  { key: "experience", href: "#experience" },
  { key: "certifications", href: "#certifications" },
  { key: "projects", href: "#projects" },
  { key: "demos", href: "/demos" },
  { key: "contact", href: "#contact" },
] as const

export function Footer() {
  const { t } = useLanguage()
  const quickLinks = QUICK_LINK_HREFS.map((item) => ({
    href: item.href,
    label: t.nav[item.key],
  }))
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNavClick = (href: string) => {
    if (href.startsWith("/") && !href.startsWith("/#")) {
      window.location.href = href
      return
    }
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    } else if (href.startsWith("#")) {
      window.location.href = `/${href}`
    }
  }

  return (
    <footer className="relative bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-5 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between gap-3 sm:block">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    if (window.location.pathname !== "/") {
                      window.location.href = "/"
                    } else {
                      scrollToTop()
                    }
                  }}
                  className="inline-flex min-h-10 items-center gap-2 group"
                >
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                    <span className="text-primary font-semibold text-base sm:text-xl">R</span>
                  </div>
                  <span className="text-foreground font-semibold text-base sm:text-xl">Rahmad Rizki</span>
                </a>

                {/* Mobile inline Social Links (next to logo to save vertical space) */}
                <div className="flex items-center gap-1.5 sm:hidden">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary border border-border hover:bg-primary/10 hover:border-primary/30 transition-colors active:scale-95 group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <p className="hidden sm:block mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
                {t.footer.tagline}
              </p>

              {/* Desktop / Tablet Social Links */}
              <div className="hidden sm:flex items-center gap-3 mt-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary border border-border hover:bg-primary/10 hover:border-primary/30 transition-colors active:scale-95 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="hidden sm:block text-sm font-semibold text-foreground mb-3">{t.footer.quickLinksTitle}</h4>
              <ul className="flex flex-wrap gap-x-3.5 gap-y-1 sm:grid sm:grid-cols-1 sm:gap-1">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.href)
                      }}
                      className="inline-flex py-1 sm:min-h-9 items-center text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info (shown on sm+ since mobile already sits directly below #contact) */}
            <div className="hidden sm:block">
              <h4 className="text-sm font-semibold text-foreground mb-3">{t.footer.contactTitle}</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  <a
                    href="mailto:rizky.business7@gmail.com"
                    className="inline-flex min-h-9 items-center hover:text-primary transition-colors break-words"
                  >
                    rizky.business7@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6282365434655"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center hover:text-primary transition-colors"
                  >
                    +62 823 6543 4655
                  </a>
                </li>
                <li className="py-1.5">Ubud, Bali, Indonesia</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar (clears floating Chatbot FAB on both mobile and desktop) */}
        <div className="pt-3.5 pb-18 sm:py-5 sm:pr-32 border-t border-border">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-muted-foreground flex flex-wrap items-center gap-1">
              <span>{t.footer.builtPrefix(new Date().getFullYear())}</span>
              <Heart className="w-3.5 h-3.5 text-primary inline shrink-0" aria-hidden="true" />
              <span>{t.footer.builtSuffix}</span>
            </p>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3.5 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
