"use client"

import { useState, useEffect } from "react"
import { m, AnimatePresence } from "framer-motion"
import { Menu, X, MessageCircleQuestion } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Projects" },
  { href: "/demos", label: "Demos" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isDemosPage, setIsDemosPage] = useState(false)

  useEffect(() => {
    setIsDemosPage(window.location.pathname.startsWith("/demos"))
    let ticking = false

    const update = () => {
      ticking = false
      setIsScrolled(window.scrollY > 50)

      const scrollPosition = window.scrollY + 100
      const sections = navLinks.map((link) => link.href.substring(1))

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
            <m.a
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
              className="group flex min-h-11 items-center gap-2.5 whitespace-nowrap"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <span className="text-lg sm:text-xl font-bold text-primary">R</span>
              </div>
              <span className="text-base sm:text-lg font-semibold text-foreground">
                Rizky<span className="text-primary">.</span>
              </span>
            </m.a>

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

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("#contact")
                }}
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
              >
                {"Let’s Talk"}
              </a>
            </div>

            {/* Mobile / Tablet Menu Button (shows below lg so tablet nav never wraps) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </nav>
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
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-lg font-bold text-primary">
                  R
                </span>
                Rizky<span className="text-primary">.</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary hover:text-primary active:scale-95"
                aria-label="Close menu"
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
                    Ask My AI
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick("#contact")
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-secondary px-5 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 active:scale-[0.98]"
                  >
                    {"Let’s Talk"}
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
