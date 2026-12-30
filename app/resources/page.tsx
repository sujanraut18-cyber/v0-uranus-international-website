import { ExternalLink, Landmark, GraduationCap, Award, Trophy, Search, Home, Languages, FileCheck, MapPin, Plane } from "lucide-react"

export const metadata = {
  title: "Useful Links for Students | Uranus International Education",
  description: "Official visa, scholarship, ranking, university finder, accommodation and English test links for students in Nepal.",
}

type L = { name: string; note: string; url: string }
const groups: { title: string; icon: any; links: L[] }[] = [
  {
    title: "Official visa & immigration",
    icon: Landmark,
    links: [
      { name: "UK Student visa (formerly Tier 4)", note: "GOV.UK – rules, fees, money you need", url: "https://www.gov.uk/student-visa" },
      { name: "UK Graduate visa", note: "GOV.UK – post-study work route", url: "https://www.gov.uk/graduate-visa" },
      { name: "UK Skilled Worker visa (formerly Tier 2)", note: "GOV.UK – work visa after studies", url: "https://www.gov.uk/skilled-worker-visa" },
      { name: "USA F-1 student visa", note: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" },
      { name: "Study in the States", note: "U.S. Homeland Security – I-20, SEVIS, OPT", url: "https://studyinthestates.dhs.gov" },
      { name: "U.S. Embassy Nepal", note: "Visa appointments in Kathmandu", url: "https://np.usembassy.gov" },
      { name: "Canada study permit", note: "IRCC – Government of Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" },
      { name: "Canada work after graduation (PGWP)", note: "IRCC – Government of Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html" },
      { name: "Australia Student visa (subclass 500)", note: "Department of Home Affairs", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { name: "Germany visa information", note: "German Federal Foreign Office", url: "https://www.auswaertiges-amt.de/en/visa-service" },
      { name: "Nepal No Objection Certificate (NOC)", note: "Ministry of Education, Nepal", url: "https://noc.moest.gov.np" },
    ],
  },
  {
    title: "Scholarships",
    icon: Award,
    links: [
      { name: "Chevening Scholarships", note: "UK Government – fully funded Master's", url: "https://www.chevening.org/scholarships/" },
      { name: "Fulbright Foreign Student Program", note: "USA – graduate study", url: "https://foreign.fulbrightonline.org" },
      { name: "Erasmus Mundus Catalogue", note: "EU-funded joint Master's", url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en" },
      { name: "DAAD Scholarships", note: "Germany – scholarship database", url: "https://www.daad.de/en/studying-in-germany/scholarships/" },
      { name: "Australia Awards", note: "Australian Government scholarships", url: "https://www.dfat.gov.au/people-to-people/australia-awards" },
      { name: "EduCanada Scholarships", note: "Government of Canada", url: "https://www.educanada.ca/scholarships-bourses/index.aspx?lang=eng" },
    ],
  },
  {
    title: "World university rankings",
    icon: Trophy,
    links: [
      { name: "QS World University Rankings", note: "Top Universities", url: "https://www.topuniversities.com/world-university-rankings" },
      { name: "Times Higher Education Rankings", note: "THE World University Rankings", url: "https://www.timeshighereducation.com/world-university-rankings" },
      { name: "U.S. News Best Global Universities", note: "usnews.com", url: "https://www.usnews.com/education/best-global-universities" },
      { name: "Complete University Guide", note: "UK league tables by subject", url: "https://www.thecompleteuniversityguide.co.uk/league-tables/rankings" },
      { name: "ShanghaiRanking (ARWU)", note: "Academic Ranking of World Universities", url: "https://www.shanghairanking.com" },
    ],
  },
  {
    title: "Find a university & course",
    icon: Search,
    links: [
      { name: "UCAS", note: "UK undergraduate & postgraduate search", url: "https://www.ucas.com" },
      { name: "Study in Australia", note: "Official Australian Government guide", url: "https://www.studyaustralia.gov.au" },
      { name: "CRICOS course search", note: "Australian registered courses", url: "https://cricos.education.gov.au" },
      { name: "EduCanada", note: "Official guide to study in Canada", url: "https://www.educanada.ca" },
      { name: "EducationUSA", note: "U.S. Department of State advising", url: "https://educationusa.state.gov" },
      { name: "Hochschulkompass", note: "All German universities & courses", url: "https://www.hochschulkompass.de/en/" },
      { name: "Study in Germany", note: "Official DAAD portal", url: "https://www.study-in-germany.de/en/" },
      { name: "Uni-assist", note: "German university applications", url: "https://www.uni-assist.de/en/" },
      { name: "Mastersportal", note: "Compare Master's worldwide", url: "https://www.mastersportal.com" },
    ],
  },
  {
    title: "Student accommodation",
    icon: Home,
    links: [
      { name: "Unite Students", note: "UK student halls", url: "https://www.unitestudents.com" },
      { name: "Amber", note: "UK, Australia, Canada, USA & more", url: "https://amberstudent.com" },
      { name: "UniAcco", note: "Global student housing", url: "https://uniacco.com" },
      { name: "Studentenwerk", note: "Germany – affordable student dorms", url: "https://www.studierendenwerke.de/en" },
    ],
  },
  {
    title: "UK essentials",
    icon: MapPin,
    links: [
      { name: "UK Student visa", note: "GOV.UK – apply, fees, money you need", url: "https://www.gov.uk/student-visa" },
      { name: "Immigration Health Surcharge (IHS)", note: "GOV.UK – NHS healthcare for visa holders", url: "https://www.gov.uk/healthcare-immigration-application" },
      { name: "TB test for UK visa", note: "GOV.UK – approved clinics", url: "https://www.gov.uk/tb-test-visa" },
      { name: "UK eVisa", note: "GOV.UK – view and prove your status", url: "https://www.gov.uk/evisa" },
      { name: "Register with a GP (doctor)", note: "NHS", url: "https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/" },
      { name: "16-25 Railcard", note: "1/3 off UK train fares", url: "https://www.16-25railcard.co.uk" },
    ],
  },
  {
    title: "USA essentials",
    icon: MapPin,
    links: [
      { name: "F-1 student visa", note: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" },
      { name: "DS-160 visa form", note: "Online non-immigrant visa application", url: "https://ceac.state.gov/genniv/" },
      { name: "Pay the I-901 SEVIS fee", note: "Study in the States", url: "https://studyinthestates.dhs.gov/students/pay-the-i-901-sevis-fee" },
      { name: "U.S. Embassy Nepal", note: "Visa appointments in Kathmandu", url: "https://np.usembassy.gov" },
      { name: "Health insurance", note: "Usually through your university – check its international office", url: "https://studyinthestates.dhs.gov" },
    ],
  },
  {
    title: "Canada essentials",
    icon: MapPin,
    links: [
      { name: "Study permit", note: "IRCC – how to apply", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" },
      { name: "Biometrics", note: "IRCC – fingerprints and photo", url: "https://www.canada.ca/en/immigration-refugees-citizenship/campaigns/biometrics.html" },
      { name: "Working while studying", note: "IRCC – off-campus work rules", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html" },
      { name: "Health insurance", note: "Each province differs – check your school's student plan", url: "https://www.educanada.ca" },
    ],
  },
  {
    title: "Australia essentials",
    icon: MapPin,
    links: [
      { name: "Student visa (subclass 500)", note: "Department of Home Affairs", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { name: "Overseas Student Health Cover (OSHC)", note: "Compare health insurers – privatehealth.gov.au", url: "https://www.privatehealth.gov.au" },
      { name: "Work rights & pay", note: "Fair Work Ombudsman – visa holders", url: "https://www.fairwork.gov.au/find-help-for/visa-holders-migrants" },
      { name: "Entering Australia", note: "Australian Border Force – what you can bring", url: "https://www.abf.gov.au/entering-and-leaving-australia" },
    ],
  },
  {
    title: "Germany essentials",
    icon: MapPin,
    links: [
      { name: "German Embassy Kathmandu", note: "Student visa appointments and checklists", url: "https://kathmandu.diplo.de/np-en" },
      { name: "Expatrio", note: "Blocked account + health insurance", url: "https://www.expatrio.com" },
      { name: "Fintiba", note: "Blocked account + health insurance", url: "https://www.fintiba.com" },
      { name: "TK health insurance", note: "Public health insurance for students", url: "https://www.tk.de/en" },
      { name: "Anabin", note: "Check if your degree/university is recognised", url: "https://anabin.kmk.org" },
    ],
  },
  {
    title: "Travel & documents from Nepal",
    icon: Plane,
    links: [
      { name: "Department of Passports", note: "New passport and status check", url: "https://nepalpassport.gov.np" },
      { name: "Department of Immigration Nepal", note: "Departure rules", url: "https://www.immigration.gov.np" },
      { name: "Nepal No Objection Certificate (NOC)", note: "Ministry of Education", url: "https://noc.moest.gov.np" },
      { name: "Google Flights", note: "Compare flight prices", url: "https://www.google.com/travel/flights" },
      { name: "Skyscanner", note: "Compare airlines", url: "https://www.skyscanner.com" },
      { name: "IATA Travel Centre", note: "Passport, visa and health rules for travel", url: "https://www.iatatravelcentre.com" },
    ],
  },
  {
    title: "English tests",
    icon: Languages,
    links: [
      { name: "IELTS", note: "Official IELTS site", url: "https://ielts.org" },
      { name: "PTE Academic", note: "Pearson", url: "https://www.pearsonpte.com" },
      { name: "TOEFL", note: "ETS", url: "https://www.ets.org/toefl.html" },
      { name: "Duolingo English Test", note: "Online test", url: "https://englishtest.duolingo.com" },
    ],
  },
  {
    title: "Student guidance",
    icon: FileCheck,
    links: [
      { name: "UKCISA", note: "UK Council for International Student Affairs", url: "https://www.ukcisa.org.uk" },
      { name: "Common App", note: "USA undergraduate applications", url: "https://www.commonapp.org" },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative py-24 hero-pattern text-white">
        <div className="container mx-auto px-4">
          <span className="eyebrow">Resources</span>
          <h1 className="mt-4 text-5xl md:text-6xl">Useful links</h1>
          <span className="gold-rule mt-6" />
          <p className="mt-6 text-lg text-navy-100 max-w-2xl">
            Official visa pages, scholarships, rankings, university finders, accommodation, insurance and travel, country by country.
            Always check the official page before you apply.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 space-y-14">
          {groups.map(({ title, icon: Icon, links }) => (
            <div key={title}>
              <div className="flex items-center gap-3 mb-6">
                <Icon className="h-6 w-6 text-gold-500" />
                <h2 className="text-3xl text-navy-900">{title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy-100 border border-navy-100">
                {links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white p-5 flex items-start justify-between gap-4 hover:bg-navy-50"
                  >
                    <div>
                      <div className="font-semibold text-navy-900 group-hover:text-gold-600">{l.name}</div>
                      <div className="text-sm text-navy-500 mt-1">{l.note}</div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gold-500 shrink-0 mt-1" />
                  </a>
                ))}
              </div>
            </div>
          ))}
          <p className="text-sm text-navy-500">
            <GraduationCap className="inline h-4 w-4 mr-1 text-gold-500" />
            Links go to official or widely used websites. Uranus International Education is not affiliated with them.
          </p>
        </div>
      </section>
    </div>
  )
}
