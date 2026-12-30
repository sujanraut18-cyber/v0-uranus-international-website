import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, ArrowUpRight, Compass, FileSearch, PenLine, ShieldCheck, Plane, MessageCircle,
  Landmark, Wallet, Briefcase, CalendarDays, BellRing, Scale, Mic, BookOpenCheck,
} from "lucide-react"
import WhatsAppButton from "@/components/whatsapp-button"

const WA = "https://wa.me/9779714040196?text=" + encodeURIComponent("Hello, I'd like a free profile review for studying abroad.")

const countries = [
  { code: "uk", name: "United Kingdom", flag: "/images/flags/uk-flag.png", img: "/images/uk-destination.jpeg", funds: "£1,203–£1,570 / month", work: "20 hrs / week in term", post: "18 months (from Jan 2027)", intakes: "Jan · May · Sep" },
  { code: "usa", name: "United States", flag: "/images/flags/usa-flag.png", img: "/images/usa-destination.png", funds: "Set by your university (I-20)", work: "On-campus, 20 hrs / week", post: "OPT 12 months, up to 36 for STEM", intakes: "Aug/Sep · Jan" },
  { code: "canada", name: "Canada", flag: "/images/flags/canada-flag.png", img: "/images/canada-destination.jpeg", funds: "CAD 23,448 / year", work: "24 hrs / week off campus", post: "PGWP up to 3 years", intakes: "Sep · Jan · May" },
  { code: "australia", name: "Australia", flag: "/images/flags/australia-flag.png", img: "/images/australia-destination.png", funds: "AUD 29,710 / year", work: "48 hrs / fortnight", post: "2–3 years", intakes: "Feb · Jul · Nov" },
  { code: "germany", name: "Germany", flag: "/images/flags/germany-flag.png", img: "/images/germany-destination.png", funds: "€11,904 blocked account", work: "140 full days / year", post: "18 months to find a job", intakes: "Oct · Apr" },
]

const updates = [
  { date: "1 Jan 2027", country: "UK", text: "Graduate visa cut from 2 years to 18 months for Bachelor's and Master's graduates. PhD stays 3 years." },
  { date: "30 Nov 2026", country: "UK", text: "Student visa living-cost proof rises to £1,570/month in London and £1,203/month elsewhere." },
  { date: "1 Sep 2026", country: "Canada", text: "Proof of funds for a single student rises to CAD 23,448 for the first year, plus tuition and travel." },
  { date: "1 Jul 2026", country: "Australia", text: "Student visa (subclass 500) application fee is now AUD 2,500." },
]

const steps = [
  { icon: Compass, title: "Profile review", text: "Grades, gap years, English score and budget, assessed honestly in one sitting. You learn where you really stand." },
  { icon: FileSearch, title: "Shortlist", text: "Universities and courses matched to your profile, career goal and budget, with entry requirements checked course by course." },
  { icon: PenLine, title: "Applications & SOP", text: "Applications prepared with you, and a Statement of Purpose that tells your own story, not a template." },
  { icon: Mic, title: "Credibility & visa interview", text: "Mock interviews on your course, university, funding and plans until your answers are clear and consistent." },
  { icon: ShieldCheck, title: "Visa file", text: "Financial documents, sponsor papers and forms checked against the latest official rules before you submit." },
  { icon: Plane, title: "Pre-departure", text: "Accommodation, insurance, travel and what to do in your first week, so you land ready." },
]

const principles = [
  { icon: Scale, title: "Honest advice first", text: "If a country, course or budget won't work for your profile, we tell you before you spend money." },
  { icon: BellRing, title: "Rules tracked every month", text: "Visa funds, work rights and post-study rules change often. We check official sources, not old blog posts." },
  { icon: BookOpenCheck, title: "Genuine documents only", text: "We never submit false papers. A clean, genuine file is the strongest file." },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <WhatsAppButton />

      {/* HERO */}
      <section className="relative overflow-hidden hero-pattern text-white">
        <div className="container mx-auto px-4 lg:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <span className="eyebrow">Study abroad consultancy · New Baneshwor, Kathmandu</span>
            <h1 className="text-5xl md:text-7xl">
              Your dream,
              <br />
              <span className="italic text-gold-300">our direction.</span>
            </h1>
            <span className="gold-rule" />
            <p className="text-lg md:text-xl text-navy-100 max-w-2xl leading-relaxed">
              Clear, honest guidance for Nepali students heading to the UK, USA, Canada, Australia and Germany. We cover
              the shortlist, the SOP, the credibility interview and the visa file, all checked against the latest rules.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={WA} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-navy-950">
                  Free profile review <MessageCircle className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/destinations">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-gold-400/60 text-white hover:bg-white/10 hover:text-white">
                  Compare destinations <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Intake panel */}
          <div className="lg:col-span-5">
            <div className="border border-gold-400/30 bg-navy-900/70 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Upcoming intakes</span>
                <CalendarDays className="h-5 w-5 text-gold-400" />
              </div>
              <ul className="mt-6 divide-y divide-white/10">
                {countries.map((c) => (
                  <li key={c.code}>
                    <Link href={`/destinations/${c.code}`} className="flex items-center justify-between py-3 group">
                      <span className="flex items-center gap-3">
                        <span className="relative h-5 w-8 overflow-hidden">
                          <Image src={c.flag} alt="" fill className="object-cover" />
                        </span>
                        <span className="text-white group-hover:text-gold-300">{c.name}</span>
                      </span>
                      <span className="text-sm text-navy-200">{c.intakes}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-navy-300">Main intakes shown. Dates vary by university and course.</p>
            </div>
          </div>
        </div>
      </section>

      {/* POLICY UPDATES */}
      <section className="bg-navy-950 text-white border-t border-gold-400/20">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow">Policy watch</span>
              <h2 className="mt-3 text-3xl md:text-4xl">What changed for students</h2>
            </div>
            <Link href="/resources" className="text-gold-300 hover:text-gold-200 inline-flex items-center text-sm font-semibold">
              Official sources <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {updates.map((u) => (
              <div key={u.text} className="bg-navy-950 p-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gold-400 font-semibold tracking-wider uppercase">{u.country}</span>
                  <span className="text-navy-300">{u.date}</span>
                </div>
                <p className="mt-3 text-navy-100 leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow">Compare at a glance</span>
            <h2 className="mt-3 text-4xl md:text-5xl text-navy-900">Five countries. The numbers that decide.</h2>
            <p className="mt-4 text-navy-600 text-lg">
              The money you must show for the visa, how much you can work, and how long you can stay after graduating.
              Checked against official sources in December 2026.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {countries.map((c) => (
              <Link key={c.code} href={`/destinations/${c.code}`} className="group bg-white border border-navy-100 hover:border-gold-400 transition-colors flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <Image src={c.img} alt={c.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <h3 className="text-2xl text-white">{c.name}</h3>
                    <span className="relative h-5 w-8 overflow-hidden shrink-0">
                      <Image src={c.flag} alt="" fill className="object-cover" />
                    </span>
                  </div>
                </div>
                <dl className="p-5 space-y-4 text-sm flex-1">
                  <div className="flex gap-3"><Wallet className="h-5 w-5 text-gold-500 shrink-0" /><div><dt className="text-navy-400 text-xs uppercase tracking-wider">Living funds</dt><dd className="text-navy-900 font-semibold">{c.funds}</dd></div></div>
                  <div className="flex gap-3"><Briefcase className="h-5 w-5 text-gold-500 shrink-0" /><div><dt className="text-navy-400 text-xs uppercase tracking-wider">Work while studying</dt><dd className="text-navy-900 font-semibold">{c.work}</dd></div></div>
                  <div className="flex gap-3"><Landmark className="h-5 w-5 text-gold-500 shrink-0" /><div><dt className="text-navy-400 text-xs uppercase tracking-wider">After graduation</dt><dd className="text-navy-900 font-semibold">{c.post}</dd></div></div>
                </dl>
                <div className="px-5 pb-5 text-sm font-semibold text-gold-600 inline-flex items-center">
                  Full guide <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-navy-400">Rules change. We confirm the latest figures for your case in your counselling session.</p>
        </div>
      </section>

      {/* ABOUT / PRINCIPLES */}
      <section id="about" className="py-20 md:py-28 bg-white border-y border-navy-100">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">About Uranus</span>
            <h2 className="mt-3 text-4xl md:text-5xl text-navy-900">Honest about chances. Precise about rules.</h2>
            <span className="gold-rule mt-6" />
            <p className="mt-6 text-navy-600 text-lg leading-relaxed">
              Uranus International Education is a Kathmandu consultancy built on one idea: every student deserves advice
              that is honest about their chances and precise about the rules.
              We stay with you from the first conversation to the day you fly.
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center text-gold-600 font-semibold">
              Visit our office in New Baneshwor <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="border-t-2 border-gold-500 pt-6">
                <p.icon className="h-7 w-7 text-gold-500" />
                <h3 className="mt-4 text-2xl text-navy-900">{p.title}</h3>
                <p className="mt-3 text-navy-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS / SERVICES */}
      <section id="services" className="py-20 md:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-3 text-4xl md:text-5xl text-navy-900">Six steps from first meeting to departure</h2>
          </div>
          <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy-100 border border-navy-100">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-[#fbfaf7] p-8">
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl text-gold-400 leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <s.icon className="h-6 w-6 text-navy-400" />
                </div>
                <h3 className="mt-6 text-2xl text-navy-900">{s.title}</h3>
                <p className="mt-3 text-navy-600 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-pattern text-white">
        <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
          <span className="eyebrow">Start here</span>
          <h2 className="mt-4 text-4xl md:text-6xl">Know your real options in one conversation.</h2>
          <p className="mt-6 text-navy-100 max-w-2xl mx-auto text-lg">
            Send your latest results, English score and budget on WhatsApp. We will tell you honestly which countries and
            courses fit, and what it will cost.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WA} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-navy-950">
                Message us on WhatsApp <MessageCircle className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-gold-400/60 text-white hover:bg-white/10 hover:text-white">
                Book an office visit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
