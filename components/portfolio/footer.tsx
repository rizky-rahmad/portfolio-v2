"use client"

import { Github, Linkedin, Instagram, Mail, Heart, ArrowUp } from "lucide-react"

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

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Demos", href: "/demos" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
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
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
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
                className="inline-flex min-h-11 items-center gap-2.5 group"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                  <span className="text-primary font-bold text-xl">R</span>
                </div>
                <span className="text-foreground font-bold text-xl">Rahmad Rizki</span>
              </a>
              <p className="mt-4 text-muted-foreground max-w-md leading-relaxed">
                Full Stack, Software &amp; Forward Deployed Engineer. Web, Mobile &amp; AI Applications for Business Workflows.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary border border-border hover:bg-primary/10 hover:border-primary/30 transition-colors active:scale-95 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
              <ul className="grid grid-cols-2 gap-1 sm:grid-cols-1">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.href)
                      }}
                      className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Contact</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  <a
                    href="mailto:rizky.business7@gmail.com"
                    className="inline-flex min-h-11 items-center hover:text-primary transition-colors break-words"
                  >
                    rizky.business7@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6282365434655"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center hover:text-primary transition-colors"
                  >
                    +62 823 6543 4655
                  </a>
                </li>
                <li className="py-2">Ubud, Bali, Indonesia</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar (extra bottom padding on mobile clears floating Chatbot FAB) */}
        <div className="pt-6 pb-24 sm:py-6 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground flex flex-wrap items-center justify-center sm:justify-start gap-1 text-center sm:text-left">
              <span>© 2024 to {new Date().getFullYear()} Rahmad Rizki. Built with</span>
              <Heart className="w-4 h-4 text-primary inline shrink-0" aria-hidden="true" />
              <span>using Next.js &amp; Tailwind CSS.</span>
            </p>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
