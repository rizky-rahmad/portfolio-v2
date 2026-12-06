"use client"

import { MapPin, Phone, Mail, Calendar, Code2, Cpu, Database, Cloud } from "lucide-react"

const skills = [
  { category: "Product Delivery", icon: Code2, items: ["Requirements clarification", "user flows", "AI-assisted development with Claude Code", "functional testing", "release preparation"] },
  { category: "AI Applications", icon: Cpu, items: ["LLM integration", "semantic search and embeddings", "retrieval-augmented generation (RAG)", "prompt design", "tool calling", "guardrails", "human handoff", "voice agents", "Mastra", "Gemini", "OpenRouter", "OpenAI Whisper", "LiveKit"] },
  { category: "Web & Mobile", icon: Code2, items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "React", "Next.js", "Tailwind CSS", "Vite", "React Native", "Expo", "responsive design", "over-the-air updates"] },
  { category: "Back-End & Data", icon: Database, items: ["Node.js", "Hono", "Express", "NestJS", "REST APIs", "webhooks", "Socket.IO", "BullMQ", "PostgreSQL", "Drizzle ORM", "Prisma", "Redis", "Supabase", "JWT", "OAuth 2.0", "role-based access control"] },
  { category: "Deployment & Testing", icon: Cloud, items: ["Docker", "Coolify", "Cloudflare", "Vercel", "GitHub Actions", "Git", "Vitest", "Playwright", "AI-assisted test creation and execution"] },
  { category: "Design", icon: Code2, items: ["UI/UX fundamentals", "Figma", "Adobe Photoshop", "Adobe Illustrator"] },
]

const bioInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Ubud, Bali, Indonesia",
    href: "https://www.google.com/maps/search/Ubud+Bali+Indonesia",
    isExternal: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+62 823 6543 4655",
    href: "https://wa.me/6282365434655",
    isExternal: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "rizky.business7@gmail.com",
    href: "mailto:rizky.business7@gmail.com",
    isExternal: false,
  },
  {
    icon: Calendar,
    label: "Experience",
    value: "3+ Years",
    href: null,
    isExternal: false,
  },
]

export function About() {
  return (
    <section id="about" className="py-16 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Professional Summary
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">
            Web, mobile, and AI applications for business workflows.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Bio Column */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                About Rahmad
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Full Stack Developer building web, mobile, and AI applications for business workflows. Works with users and stakeholders to define product flows, guide AI-assisted implementation with Claude Code, test solutions, and support releases. Experience includes messaging, booking, HR workflows, and website building. Interested in full-time and international remote opportunities, including forward deployed engineering.
              </p>

              {/* Bio Info List (hairline rows, no card-inside-card) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 divide-y sm:divide-y-0 border-t border-border pt-4">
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
                      key={info.label}
                      href={info.href}
                      target={info.isExternal ? "_blank" : undefined}
                      rel={info.isExternal ? "noopener noreferrer" : undefined}
                      className="group flex min-h-12 items-center gap-3 py-2.5 rounded-lg transition-colors hover:text-primary active:scale-[0.99]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={info.label}
                      className="flex min-h-12 items-center gap-3 py-2.5"
                    >
                      {inner}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Interests */}
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Interests &amp; Future Goals</h3>
              <div className="flex flex-wrap gap-2">
                {["Machine Learning", "Computer Vision", "NLP", "Hackathons", "Java (Spring Boot)", "PHP (Laravel)"].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 text-sm rounded-lg bg-primary/10 text-primary border border-primary/20"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Column */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              Technical Expertise
            </h3>
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="bg-card rounded-2xl border border-border p-5 sm:p-6 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <skillGroup.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="font-semibold text-foreground">{skillGroup.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Methodologies */}
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-6">
              <h4 className="font-semibold text-foreground mb-3">Methodologies</h4>
              <div className="flex flex-wrap gap-2">
                {["Agile (Scrum)", "Waterfall", "SDLC", "Technical Support"].map((method) => (
                  <span
                    key={method}
                    className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
