import Link from "next/link"
import LegalPage from "@/components/legal-page"

export const metadata = { title: "Sitemap | Uranus International Education" }

const sections = [
  { title: "Main pages", links: [["Home", "/"], ["About Us", "/#about"], ["Services", "/#services"], ["Applied Courses", "/applied-courses"], ["Useful Links", "/resources"], ["Contact Us", "/contact"]] },
  { title: "Study destinations", links: [["All destinations", "/destinations"], ["Study in the UK", "/destinations/uk"], ["Study in the USA", "/destinations/usa"], ["Study in Canada", "/destinations/canada"], ["Study in Australia", "/destinations/australia"], ["Study in Germany", "/destinations/germany"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms-of-service"]] },
]

export default function SiteMapPage() {
  return (
    <LegalPage eyebrow="Navigate" title="Sitemap">
      {sections.map((s) => (
        <div key={s.title}>
          <h2>{s.title}</h2>
          <ul>
            {s.links.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </LegalPage>
  )
}
