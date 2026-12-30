import type { ReactNode } from "react"

export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative py-20 hero-pattern text-white">
        <div className="container mx-auto px-4">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
          <span className="gold-rule mt-6" />
          {updated && <p className="mt-6 text-navy-200 text-sm">Last updated: {updated}</p>}
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl text-navy-800 leading-relaxed space-y-6 [&_h2]:text-3xl [&_h2]:text-navy-900 [&_h2]:mt-10 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-gold-600 [&_a]:underline">
          {children}
        </div>
      </section>
    </div>
  )
}
