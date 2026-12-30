import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import UKFeature from "@/components/uk-feature"
import USAFeature from "@/components/usa-feature"
import CanadaFeature from "@/components/canada-feature"
import GermanyFeature from "@/components/germany-feature"
import AustraliaFeature from "@/components/australia-feature"

const DEEP: Record<string, React.ComponentType> = { uk: UKFeature, usa: USAFeature, canada: CanadaFeature, australia: AustraliaFeature, germany: GermanyFeature }
import { Button } from "@/components/ui/button"
import { CheckCircle2, GraduationCap, CalendarDays, FileText, ClipboardList, MessageCircle, Wallet } from "lucide-react"

type Country = {
  name: string
  tagline: string
  image: string
  flag: string
  accent: string
  why: string[]
  courses: string[]
  intakes: string[]
  requirements: string[]
  documents: string[]
  funds: string[]
}

const COMMON_DOCS = [
  "Valid passport",
  "Academic transcripts and certificates (SEE, +2, Bachelor's if applicable)",
  "English test score (IELTS, PTE, TOEFL or Duolingo, as the university accepts)",
  "Statement of Purpose / Personal Statement",
  "CV and work experience letters (if any)",
  "Financial documents: bank balance, sponsor letter, income and tax papers",
]

const countries: Record<string, Country> = {
  uk: {
    name: "United Kingdom",
    tagline: "World-class universities and shorter, career-focused degrees",
    image: "/images/uk-destination.jpeg",
    flag: "/images/flags/uk-flag.png",
    accent: "text-red-600",
    why: [
      "Globally recognised degrees from historic and modern universities",
      "Shorter programmes: 3-year Bachelor's and 1-year Master's in most cases",
      "Post-study work options for eligible graduates",
      "Many universities accept students with a gap and offer scholarships",
    ],
    courses: ["Business & Management", "Computing & Data Science", "Engineering", "Nursing & Health", "Finance & Accounting", "Hospitality & Tourism"],
    intakes: ["January", "May (selected universities)", "September (main intake)"],
    requirements: [
      "Bachelor's: completed +2 with good grades",
      "Master's: recognised Bachelor's degree",
      "English: IELTS / PTE / TOEFL or university's own test",
      "Pre-CAS / credibility interview with the university",
    ],
    funds: ["£1,570 a month in London or £1,203 a month outside London, for up to 9 months (applications from 30 Nov 2026)", "Plus any first-year tuition fee not yet paid", "Money must be held for 28 days in a row"],
    documents: [...COMMON_DOCS, "CAS from the university and TB test certificate for the visa"],
  },
  usa: {
    name: "United States",
    tagline: "Flexible education, research and the widest choice of universities",
    image: "/images/usa-destination.png",
    flag: "/images/flags/usa-flag.png",
    accent: "text-blue-600",
    why: [
      "Thousands of universities and colleges for every budget and profile",
      "Flexible curriculum: change or combine majors",
      "Strong research, internships and campus life",
      "Practical training (OPT) options for eligible graduates, especially in STEM",
    ],
    courses: ["Computer Science & IT", "Engineering", "Business Analytics", "Data Science", "Public Health", "MBA"],
    intakes: ["Fall (August/September, main intake)", "Spring (January)", "Summer (limited)"],
    requirements: [
      "Bachelor's: completed +2; SAT may be optional",
      "Master's: recognised Bachelor's degree; GRE/GMAT for some programmes",
      "English: IELTS / TOEFL / Duolingo",
      "F-1 visa interview at the US Embassy",
    ],
    funds: ["No single national figure: each university sets the amount shown on your I-20", "Usually one year of tuition plus living costs", "Typical living costs: USD 18,000-25,000 a year, depending on the city"],
    documents: [...COMMON_DOCS, "I-20 from the university, SEVIS fee receipt and DS-160 form"],
  },
  canada: {
    name: "Canada",
    tagline: "Practical learning, safe cities and a multicultural life",
    image: "/images/canada-destination.jpeg",
    flag: "/images/flags/canada-flag.png",
    accent: "text-red-600",
    why: [
      "High-quality universities and career-focused colleges",
      "Safe, welcoming and multicultural society",
      "Post-graduation work permit options for eligible programmes",
      "Co-op programmes that include paid work experience",
    ],
    courses: ["Business & Management", "IT & Computer Programming", "Healthcare", "Engineering Technology", "Supply Chain", "Hospitality"],
    intakes: ["September (main intake)", "January", "May (selected colleges)"],
    requirements: [
      "Diploma / Bachelor's: completed +2",
      "Postgraduate: recognised Bachelor's degree",
      "English: IELTS / PTE / TOEFL / Duolingo",
      "Provincial Attestation Letter (PAL) where required",
    ],
    funds: ["CAD 23,448 for one year of living costs (applications from 1 Sept 2026, outside Quebec)", "Plus first-year tuition and travel costs", "Officers now check where the money comes from in every application"],
    documents: [...COMMON_DOCS, "Letter of acceptance, PAL and GIC / proof of funds"],
  },
  australia: {
    name: "Australia",
    tagline: "Top universities, great lifestyle and part-time work rights",
    image: "/images/australia-destination.png",
    flag: "/images/flags/australia-flag.png",
    accent: "text-blue-600",
    why: [
      "Several universities ranked among the world's best",
      "Part-time work rights during studies",
      "Post-study work options for eligible graduates",
      "Excellent quality of life and sunny weather",
    ],
    courses: ["Nursing", "IT & Cyber Security", "Accounting", "Engineering", "Business", "Social Work"],
    intakes: ["February (main intake)", "July", "November (selected institutions)"],
    requirements: [
      "Bachelor's: completed +2 with required grades",
      "Master's: recognised Bachelor's degree",
      "English: IELTS / PTE / TOEFL",
      "Genuine Student (GS) requirement for the visa",
    ],
    funds: ["AUD 29,710 for 12 months of living costs", "Plus first-year tuition and about AUD 2,000 for travel", "Student visa fee: AUD 2,500 (from 1 July 2026)"],
    documents: [...COMMON_DOCS, "CoE from the institution, OSHC health cover and GS statement"],
  },
  germany: {
    name: "Germany",
    tagline: "Low or no tuition at public universities and strong engineering",
    image: "/images/germany-destination.png",
    flag: "/images/flags/germany-flag.png",
    accent: "text-red-600",
    why: [
      "Most public universities charge little or no tuition",
      "World-famous for engineering, technology and research",
      "Many Master's programmes taught in English",
      "Job-seeking options after graduation in Europe's largest economy",
    ],
    courses: ["Mechanical & Automotive Engineering", "Computer Science", "Data Science & AI", "Renewable Energy", "Business & Economics", "Electrical Engineering"],
    intakes: ["Winter semester (October, main intake)", "Summer semester (April)"],
    requirements: [
      "Bachelor's: +2 plus Studienkolleg or one year of university in Nepal",
      "Master's: relevant Bachelor's degree with good grades",
      "English (IELTS/TOEFL) or German (B1–C1) depending on the course",
      "APS certificate (where required) and blocked account",
    ],
    funds: ["€11,904 in a blocked account, released at €992 a month", "Health insurance: roughly €120-140 a month", "Semester fee at public universities: usually €150-350"],
    documents: [...COMMON_DOCS, "APS certificate, blocked account confirmation and health insurance"],
  },
}

export function generateStaticParams() {
  return Object.keys(countries).map((country) => ({ country }))
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const c = countries[country]
  return { title: c ? `Study in ${c.name} | Uranus International Education` : "Study Destinations" }
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const c = countries[country]
  if (!c) notFound()

  const whatsapp = `https://wa.me/9779714040196?text=${encodeURIComponent(`Hello, I want to study in ${c.name}. Please guide me.`)}`

  const Block = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
    <div className="bg-white rounded-sm shadow-md border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`h-6 w-6 ${c.accent}`} />
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <ul className="space-y-2 text-gray-700">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative h-[320px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image src={c.image} alt={c.name} fill className="object-cover brightness-[0.55]" priority />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-20 relative">
              <Image src={c.flag} alt={`${c.name} flag`} fill className="object-cover rounded-md shadow-lg" />
            </div>
            <Link href="/destinations" className="text-sm underline text-gray-200">
              All destinations
            </Link>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Study in {c.name}</h1>
          <p className="mt-3 text-lg max-w-2xl">{c.tagline}</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Block icon={GraduationCap} title={`Why study in ${c.name}`} items={c.why} />
          <Block icon={ClipboardList} title="Popular courses" items={c.courses} />
          <Block icon={CalendarDays} title="Intakes" items={c.intakes} />
          <Block icon={FileText} title="Entry requirements" items={c.requirements} />
          <div className="md:col-span-2">
            <Block icon={Wallet} title="Money you must show for the visa" items={c.funds} />
          </div>
          <div className="md:col-span-2">
            <Block icon={FileText} title="Documents you will need" items={c.documents} />
          </div>
          <p className="md:col-span-2 text-sm text-gray-500">
            Figures checked December 2026. Visa and work rules change often. We check the latest rules for your profile in your free counselling session.
          </p>
        </div>
      </section>

      {DEEP[country] && (() => { const Deep = DEEP[country]; return <Deep /> })()}

      <section className="py-12 bg-navy-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to study in {c.name}?</h2>
          <p className="mt-3 text-gray-300 max-w-xl mx-auto">
            Get free counselling on universities, scholarships, costs and your visa from Uranus International Education.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" className="w-full bg-transparent text-white border-white hover:bg-white hover:text-black">
                Book free counselling
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
