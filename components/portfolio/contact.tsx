"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Contact() {
  const { t } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const contactInfo = [
    {
      key: "email",
      icon: Mail,
      label: "Email",
      value: "rizky.business7@gmail.com",
      href: "mailto:rizky.business7@gmail.com",
    },
    {
      key: "whatsapp",
      icon: Phone,
      label: "WhatsApp",
      value: "+62 823 6543 4655",
      href: "https://wa.me/6282365434655",
    },
    {
      key: "location",
      icon: MapPin,
      label: t.contact.locationLabel,
      value: "Ubud, Bali, Indonesia",
      href: "https://maps.google.com/?q=Ubud+Bali",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const tpl = t.contact.waTemplate
    const waMessage = `${tpl.header}

*${tpl.name}:* ${formData.name}
*${tpl.email}:* ${formData.email}
*${tpl.subject}:* ${formData.subject}

*${tpl.message}:*
${formData.message}`

    const encodedMessage = encodeURIComponent(waMessage)
    const waUrl = `https://wa.me/6282365434655?text=${encodedMessage}`

    window.open(waUrl, "_blank")

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })

    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-16 sm:py-28 relative bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            {t.contact.heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            {t.contact.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              {t.contact.infoTitle}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t.contact.infoIntro}
            </p>

            <div className="space-y-3 mb-8">
              {contactInfo.map((info) => (
                <a
                  key={info.key}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-card border border-border transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 active:scale-[0.99] group"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <info.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground">{info.label}</p>
                    <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-words">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-card border border-primary/25 rounded-2xl p-5 sm:p-6">
              <h4 className="font-semibold text-foreground mb-1.5">{t.contact.directTitle}</h4>
              <p className="text-sm text-muted-foreground">
                {t.contact.directBody}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
              <h3 className="text-xl font-semibold text-foreground mb-5">
                {t.contact.formTitle}
              </h3>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle className="w-7 h-7 text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">{t.contact.submittedTitle}</h4>
                  <p className="text-muted-foreground">
                    {t.contact.submittedBody}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                        {t.contact.fields.name}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-12 w-full px-4 rounded-xl bg-secondary border border-[color:var(--input-border)] text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary"
                        placeholder={t.contact.fields.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                        {t.contact.fields.email}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-12 w-full px-4 rounded-xl bg-secondary border border-[color:var(--input-border)] text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary"
                        placeholder={t.contact.fields.emailPlaceholder}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1.5">
                      {t.contact.fields.subject}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="h-12 w-full px-4 rounded-xl bg-secondary border border-[color:var(--input-border)] text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary"
                      placeholder={t.contact.fields.subjectPlaceholder}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                      {t.contact.fields.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-[color:var(--input-border)] text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-primary resize-none"
                      placeholder={t.contact.fields.messagePlaceholder}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 w-full inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 bg-primary text-primary-foreground rounded-xl font-semibold transition-colors hover:bg-primary/90 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        <span>{t.contact.submitting}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" aria-hidden="true" />
                        <span>{t.contact.submitCta}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
