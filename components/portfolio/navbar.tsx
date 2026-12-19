"use client"

import { useState, useEffect } from "react"
import { m, AnimatePresence } from "framer-motion"
import { Menu, X, MessageCircleQuestion, Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/components/language-provider"
import type { Locale } from "@/lib/i18n"

const NAV_HREFS = [
  { href: "#about", key: "about" },
  { href: "#education", key: "education" },
  { href: "#experience", key: "experience" },
  { href: "#certifications", key: "certifications" },
  { href: "#projects", key: "projects" },
  { href: "/demos", key: "demos" },
  { href: "#contact", key: "contact" },
] as const

function LanguageToggle({
  locale,
  onSelect,
  ariaLabel,
}: {
  locale: Locale
  onSelect: (next: Locale) => void
  ariaLabel: string
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex h-11 items-center rounded-xl border border-border bg-secondary/70 p-1"
    >
      <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-muted-foreground sm:block" aria-hidden="true" />
      {(["en", "id"] as const).map((code) => {
        const active = locale === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-xs font-semibold uppercase transition-colors cursor-pointer",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isDemosPage, setIsDemosPage] = useState(false)

  const navLinks = NAV_HREFS.map((item) => ({
    href: item.href,
    label: t.nav[item.key],
  }))

  useEffect(() => {
    setIsDemosPage(window.location.pathname.startsWith("/demos"))
    let ticking = false

    const update = () => {
      ticking = false
      setIsScrolled(window.scrollY > 50)

      const scrollPosition = window.scrollY + 100
      const sections = NAV_HREFS.map((link) => link.href.substring(1))

      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section)
          break
        }
      }
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Lock body scroll and close on Escape when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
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

  const handleOpenChatbot = () => {
    setIsMobileMenuOpen(false)
    window.dispatchEvent(new CustomEvent("open-rizky-chatbot"))
  }

  const isActive = (href: string) =>
    href === "/demos" ? isDemosPage : activeSection === href.substring(1)

  return (
    <>
      <m.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
          isScrolled || isMobileMenuOpen
            ? "bg-background/95 border-b border-border"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-2">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setIsMobileMenuOpen(false)
                if (window.location.pathname !== "/") {
                  window.location.href = "/"
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
              }}
              className="group flex min-h-11 items-center gap-2.5 whitespace-nowrap active:scale-[0.98] transition-transform"
            >
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <span className="text-lg sm:text-xl font-semibold text-primary">R</span>
              </div>
              <span className="text-base sm:text-lg font-semibold text-foreground">
                Rizky<span className="text-primary">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    isActive(link.href)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <m.div
                      layoutId="activeSection"
                      className="absolute inset-0 -z-10 rounded-lg bg-primary/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Desktop Actions: Language Switcher + CTA Button */}
            <div className="hidden lg:flex items-center gap-2.5">
              <LanguageToggle
                locale={locale}
                onSelect={setLocale}
                ariaLabel={t.nav.switchLanguage}
              />
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("#contact")
                }}
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
              >
                {t.nav.cta}
              </a>
            </div>

            {/* Mobile / Tablet Actions: Language Switcher + Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageToggle
                locale={locale}
                onSelect={setLocale}
                ariaLabel={t.nav.switchLanguage}
              />
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95"
                aria-label={t.nav.openMenu}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </nav>
        {!isMobileMenuOpen && <div className="scroll-progress" aria-hidden="true" />}
      </m.header>

      {/* Mobile / Tablet Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-background pt-20 pb-8 lg:hidden"
          >
            {/* Close button bar aligned with fixed header */}
            <div className="fixed top-0 left-0 right-0 z-10 flex h-16 items-center justify-between border-b border-border bg-background px-4 sm:h-20 sm:px-6">
              <span className="flex items-center gap-2.5 text-base font-semibold text-foreground">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-lg font-semibold text-primary">
                  R
                </span>
                Rizky<span className="text-primary">.</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95"
                aria-label={t.nav.closeMenu}
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <nav className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, index) => (
                  <m.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive(link.href)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </m.a>
                ))}

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleOpenChatbot}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                  >
                    <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
                    {t.nav.askAi}
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick("#contact")
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-5 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 active:scale-[0.98]"
                  >
                    {t.nav.cta}
                  </a>
                </div>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
