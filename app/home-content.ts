// Markup for the home page. Kept as plain HTML so the design matches the approved mock-up exactly.
const WA = "https://wa.me/9779714040196?text=" + encodeURIComponent("Hello, I'd like a free profile review for studying abroad.")

const icon = (paths: string, blue = false) =>
  `<div class="ico${blue ? " b" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg></div>`

type Dest = { code: string; name: string; tag: string; title: string; text: string; img?: string; svg?: string; alt: string; funds: string; work: string; post: string; intakes: string; link: string }

const IRELAND_SVG = `<svg class="pic" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Green rolling hills by the sea with a white cottage"><rect width="320" height="160" fill="#cfe8f3"/><circle cx="60" cy="38" r="16" fill="#ffd66b"/><rect y="100" width="320" height="60" fill="#2f6f9f"/><path d="M0,102 C60,70 120,80 180,104 L180,160 L0,160Z" fill="#3fa66a"/><path d="M120,160 C170,92 230,82 300,90 L300,160Z" fill="#2e8b57"/><path d="M0,130 C80,108 160,114 240,160 L0,160Z" fill="#1f6b42"/><g transform="translate(70,96)"><rect width="30" height="16" fill="#fff"/><path d="M-3,0 L15,-12 L33,0Z" fill="#8a5a2b"/><rect x="12" y="6" width="6" height="10" fill="#c8102e"/></g></svg>`

const destinations: Dest[] = [
  { code: "canada", name: "Canada", tag: "Canada", title: "Colleges and universities across Canada", text: "Programme selection, applications and study permit guidance, with an eye on post-study work options.", img: "/images/canada-destination.jpeg", alt: "Toronto waterfront skyline", funds: "CAD 23,448 / year", work: "24 hrs / week off campus", post: "PGWP up to 3 years", intakes: "Sep · Jan · May", link: "/destinations/canada" },
  { code: "australia", name: "Australia", tag: "Australia", title: "Universities and TAFE-linked pathways", text: "Course and university selection, GTE-style statements, visa documents and guidance on post-study work rights.", img: "/images/australia-destination.png", alt: "Sydney harbour and opera house", funds: "AUD 29,710 / year", work: "48 hrs / fortnight", post: "2–3 years", intakes: "Feb · Jul · Nov", link: "/destinations/australia" },
  { code: "ireland", name: "Ireland", tag: "Ireland", title: "English-speaking, and growing fast", text: "Universities and institutes of technology, with advice on courses, intakes and the stay-back route after graduation.", svg: IRELAND_SVG, alt: "", funds: "€10,000 / year", work: "20 hrs / week in term", post: "Stamp 1G: 1 year (Level 8), up to 2 years (Level 9)", intakes: "Sep · Jan", link: "/contact" },
  { code: "germany", name: "Germany", tag: "Germany", title: "Public and private universities", text: "Programme selection, admission documents, and support exploring scholarship options such as DAAD.", img: "/images/germany-destination.png", alt: "Cologne cathedral and bridge at dusk", funds: "€11,904 blocked account", work: "140 full days / year", post: "18 months to find a job", intakes: "Oct · Apr", link: "/destinations/germany" },
  { code: "usa", name: "United States", tag: "United States", title: "Universities across the USA", text: "University shortlisting, applications, funding and assistantship options, and visa interview preparation.", img: "/images/usa-destination.png", alt: "Statue of Liberty at sunset", funds: "Set by your university (I-20)", work: "On-campus, 20 hrs / week", post: "OPT 12 months, up to 36 for STEM", intakes: "Aug/Sep · Jan", link: "/destinations/usa" },
  { code: "uk", name: "United Kingdom", tag: "United Kingdom", title: "Universities across the UK", text: "Course shortlisting, applications, personal statements, and guidance on intakes and offers.", img: "/images/uk-destination.jpeg", alt: "Westminster and the Thames in London", funds: "£1,203–£1,570 / month", work: "20 hrs / week in term", post: "18 months (from Jan 2027)", intakes: "Jan · May · Sep", link: "/destinations/uk" },
]

const updates = [
  { date: "1 Jan 2027", country: "UK", text: "Graduate visa cut from 2 years to 18 months for Bachelor's and Master's graduates. PhD stays 3 years." },
  { date: "30 Nov 2026", country: "UK", text: "Student visa living-cost proof rises to £1,570/month in London and £1,203/month elsewhere." },
  { date: "1 Sep 2026", country: "Canada", text: "Proof of funds for a single student rises to CAD 23,448 for the first year, plus tuition and travel." },
  { date: "1 Jul 2026", country: "Australia", text: "Student visa (subclass 500) application fee is now AUD 2,500." },
]

const steps = [
  { title: "Profile review", text: "Grades, gap years, English score and budget, assessed honestly in one sitting. You learn where you really stand." },
  { title: "Shortlist", text: "Universities and courses matched to your profile, career goal and budget, with entry requirements checked course by course." },
  { title: "Applications & SOP", text: "Applications prepared with you, and a Statement of Purpose that tells your own story, not a template." },
  { title: "Credibility & visa interview", text: "Mock interviews on your course, university, funding and plans until your answers are clear and consistent." },
  { title: "Visa file", text: "Financial documents, sponsor papers and forms checked against the latest official rules before you submit." },
  { title: "Pre-departure", text: "Accommodation, insurance, travel and what to do in your first week, so you land ready." },
]

const principles = [
  { i: icon('<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z"/>', true), title: "Honest advice first", text: "If a country, course or budget won't work for your profile, we tell you before you spend money." },
  { i: icon('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>'), title: "Rules tracked every month", text: "Visa funds, work rights and post-study rules change often. We check official sources, not old blog posts." },
  { i: icon('<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zM8 12l3 3 5-6"/>', true), title: "Genuine documents only", text: "We never submit false papers. A clean, genuine file is the strongest file." },
]

const degrees = [
  { tag: "MSc (taught)", title: "Master of Science", text: "Mostly lectures, coursework and exams, finished with a dissertation.", d: [["Length", "1 year in the UK and Ireland; usually 2 years in Germany, the USA and Canada"], ["Entry", "Relevant bachelor's degree and English test"], ["Funding", "Mostly self-funded or partial scholarships"], ["Suits", "Career change, industry jobs, a step towards research"]] },
  { tag: "MSc by Research / MRes", title: "Research master's", text: "A large independent research project under a supervisor, with little or no taught content.", d: [["Length", "1 to 2 years"], ["Entry", "Strong bachelor's, research interest, often a short proposal"], ["Funding", "Sometimes funded through a project or supervisor"], ["Suits", "Students who want research experience before a PhD"]] },
  { tag: "MPhil", title: "Master of Philosophy", text: "An advanced research degree with a thesis. In the UK it is often the first stage of a PhD, upgraded after review.", d: [["Length", "1 to 2 years"], ["Entry", "Strong bachelor's or master's and a research proposal"], ["Funding", "Often linked to PhD studentships"], ["Suits", "Research careers, or as a route into a PhD"]] },
  { tag: "PhD", title: "Doctor of Philosophy", text: "Original research that adds new knowledge to a field, written up as a thesis and defended in a viva.", d: [["Length", "3 to 4 years in the UK, Ireland, Australia and Germany; 4 to 6 in the USA and Canada"], ["Entry", "Usually a master's (the USA often accepts a bachelor's), proposal, supervisor contact, publications help"], ["Funding", "Often fully funded through studentships, teaching or research assistantships, or paid positions in Germany"], ["Suits", "Academic, research and senior specialist careers"]] },
]

const GLOBE = `<svg class="globe" viewBox="0 0 400 360" role="img" aria-label="A globe with flight paths from Kathmandu to Canada, the USA, Ireland, the UK, Germany and Australia"><g transform="translate(52,44)" fill="#c9a44c"><path d="M0,14 L34,0 L68,14 L34,28 Z"/><path d="M16,21 L16,34 C26,41 42,41 52,34 L52,21 L34,28 Z" opacity=".8"/><path d="M62,16 L62,36" stroke="#c9a44c" stroke-width="2.5"/><circle cx="62" cy="38" r="3"/></g><circle cx="200" cy="190" r="150" fill="#1f2d4d"/><g fill="none" stroke="#2c3c61" stroke-width="1.2"><ellipse cx="200" cy="190" rx="150" ry="55"/><ellipse cx="200" cy="190" rx="150" ry="110"/><ellipse cx="200" cy="190" rx="60" ry="150"/><ellipse cx="200" cy="190" rx="115" ry="150"/><path d="M50,190 H350 M200,40 V340"/></g><g fill="#2f9e6b" opacity=".9"><path d="M92,118 C118,92 166,98 170,130 C172,156 140,168 120,176 C98,170 82,146 92,118Z"/><path d="M200,104 C232,90 274,106 300,140 C318,170 306,214 282,222 C256,226 248,196 238,176 C228,156 196,140 200,104Z"/><path d="M140,230 C160,220 182,240 174,268 C166,292 146,294 138,272 C132,254 128,238 140,230Z"/><path d="M282,262 C300,252 326,258 328,276 C330,294 306,302 290,296 C276,290 270,270 282,262Z"/></g><g fill="none" stroke="#d9bc73" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"><path d="M282,200 Q200,40 112,126"/><path d="M282,200 Q205,100 132,160"/><path d="M282,200 Q240,84 206,120"/><path d="M282,200 Q252,96 224,112"/><path d="M282,200 Q268,138 248,128"/><path d="M282,200 Q330,230 304,276"/></g><path d="M0,-9 L2,-2 L10,2 L10,4 L2,2 L1,8 L4,10 L4,11 L0,10 L-4,11 L-4,10 L-1,8 L-2,2 L-10,4 L-10,2 L-2,-2 Z" transform="translate(196,82) rotate(-75) scale(1.3)" fill="#fff"/><g fill="#fff" stroke="#c9a44c" stroke-width="2.5"><circle cx="112" cy="126" r="5"/><circle cx="132" cy="160" r="5"/><circle cx="206" cy="120" r="5"/><circle cx="224" cy="112" r="5"/><circle cx="248" cy="128" r="5"/><circle cx="304" cy="276" r="5"/></g><circle cx="282" cy="200" r="8" fill="#c9a44c" stroke="#fff" stroke-width="3"/><g fill="#f4f6fa" font-family="system-ui,sans-serif" font-size="12" font-weight="600"><text x="104" y="112" text-anchor="middle">Canada</text><text x="132" y="182" text-anchor="middle">USA</text><text x="196" y="142" text-anchor="middle">Ireland</text><text x="224" y="98" text-anchor="middle">UK</text><text x="258" y="132">Germany</text><text x="270" y="224" text-anchor="middle">Kathmandu</text><text x="304" y="300" text-anchor="middle">Australia</text></g></svg>`

const destCard = (c: Dest) => `
  <a class="card" href="${c.link}">
    ${c.img ? `<img class="pic" src="${c.img}" alt="${c.alt}" loading="lazy">` : c.svg}
    <span class="tag">${c.tag}</span>
    <h3>${c.title}</h3>
    <p>${c.text}</p>
    <dl class="facts"><dt>Living funds</dt><dd>${c.funds}</dd><dt>Work in study</dt><dd>${c.work}</dd><dt>Post-study</dt><dd>${c.post}</dd><dt>Intakes</dt><dd>${c.intakes}</dd></dl>
    <span class="more">${c.code === "ireland" ? "Ask us about Ireland →" : `Study in ${c.name} →`}</span>
  </a>`

export const HOME_HTML = `
<div class="hero"><div class="wrap hero-grid"><div>
  <span class="eyebrow">Study abroad consultancy · New Baneshwor, Kathmandu</span>
  <h1>Your dream, <em>our direction.</em></h1>
  <p class="intro">Clear, honest guidance for Nepali students heading to Canada, Australia, Ireland, Germany, the USA and the UK, for applied and research degrees alike. We cover the shortlist, the SOP, the credibility interview and the visa file, all checked against the latest rules.</p>
  <div class="btns">
    <a class="btn" href="${WA}" target="_blank" rel="noopener noreferrer">Free profile review</a>
    <a class="btn ghost" href="#destinations">Compare destinations</a>
  </div>
  <div class="chips">${destinations.map((d) => `<a href="#destinations">${d.code === "usa" ? "USA" : d.code === "uk" ? "UK" : d.name}</a>`).join("")}</div>
  </div>
  ${GLOBE}
</div></div>

<div class="watch"><div class="wrap">
  <div class="row"><div><span class="eyebrow">Policy watch</span><h2 style="margin-top:.6rem">What changed for students</h2></div><a href="/resources">Official sources ↗</a></div>
  <div class="watch-grid">${updates.map((u) => `<div><b>${u.country}</b><span>${u.date}</span><p>${u.text}</p></div>`).join("")}</div>
</div></div>

<section id="destinations" class="dest"><div class="wrap">
  <span class="eyebrow">Destinations</span>
  <h2>Where we help you study</h2>
  <p class="lead">Six destinations, chosen for strong universities and clear pathways for international students, with the numbers that decide.</p>
  <div class="grid">${destinations.map(destCard).join("")}</div>
  <p class="small">Figures for a single student, from official sources at the time of writing. Rules change often, so we confirm them with you before you apply.</p>
</div></section>

<section id="programmes" class="alt"><div class="wrap">
  <span class="eyebrow">Programmes</span>
  <h2>Applied and research programmes</h2>
  <p class="lead">Both paths matter equally. We help you choose the one that fits your goals.</p>
  <div class="grid">
    <div class="card">${icon('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>')}<span class="tag">Applied</span><h3>Career-focused degrees</h3><p>Taught bachelor's and master's courses in fields such as engineering, IT, business, economics, biomedical science, health and hospitality, built around industry skills and employability. <a href="/applied-courses">See applied courses →</a></p></div>
    <div class="card">${icon('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10"/>', true)}<span class="tag">Research</span><h3>Academic and research degrees</h3><p>Thesis-based master's, MRes, MPhil and PhD routes in areas such as international relations, psychology, economics, biomedical sciences and the pure and theoretical sciences, including finding supervisors and funded positions.</p></div>
    <div class="card">${icon('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>')}<span class="tag">IT and AI</span><h3>Choosing IT courses carefully</h3><p>AI is changing which tech jobs are in demand, and general app development is being automated fastest. Rather than those courses, we steer students towards fields that stay relevant in the AI era: cloud computing, big data analytics, artificial intelligence and machine learning, data science and cybersecurity. We check each course's modules and graduate outcomes before you apply.</p></div>
  </div>

  <div class="deg" id="research-degrees">
    <h3 class="sub">Research degrees explained</h3>
    <p class="lead">What each postgraduate route involves, so you can pick the right one before you apply.</p>
    <div class="grid">${degrees.map((g) => `<div class="card"><span class="tag">${g.tag}</span><h3>${g.title}</h3><p>${g.text}</p><dl>${g.d.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`).join("")}</div>
    <p class="small">For research degrees we help you find supervisors, write a strong research proposal and email, and target funded positions. Exact lengths and requirements vary by university.</p>
  </div>
</div></section>

<section id="services"><div class="wrap">
  <span class="eyebrow">How we work</span>
  <h2>Six steps from first meeting to departure</h2>
  <p class="lead">One team from first conversation to arrival, no surprises.</p>
  <div class="steps">${steps.map((s) => `<div><h3>${s.title}</h3><p>${s.text}</p></div>`).join("")}</div>
</div></section>

<section id="about" class="alt"><div class="wrap">
  <span class="eyebrow">About Uranus</span>
  <h2>Honest about chances. Precise about rules.</h2>
  <p class="lead">An engineer-founded consultancy in New Baneshwor, Kathmandu. <a href="/about">More about us →</a></p>
  <div class="grid">${principles.map((p) => `<div class="card">${p.i}<h3>${p.title}</h3><p>${p.text}</p></div>`).join("")}</div>
</div></section>

<section id="benefits" class="band"><div class="wrap split">
  <div>
    <span class="eyebrow">Benefits</span>
    <h2 style="margin-top:.6rem">Benefits for our students</h2>
    <p class="lead">Studying abroad is expensive. We try to take some of the weight off.</p>
  </div>
  <ul class="perks">
    <li>Free laptop for students who enrol with us</li>
    <li>Discounts on accommodation</li>
    <li>Discounts on travel</li>
    <li>Plain-language advice from a founder who has been through the process himself</li>
  </ul>
</div></section>

<section class="contact"><div class="wrap">
  <span class="eyebrow">Start here</span>
  <h2 style="margin-top:.6rem">Know your real options in one conversation.</h2>
  <p>Tell us where you are in your journey. We reply personally.</p>
  <div class="btns">
    <a class="btn" href="${WA}" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
    <a class="btn ghost" href="/contact">Contact page</a>
  </div>
  <p class="lines"><a href="mailto:info@uranusnepal.asia">info@uranusnepal.asia</a> · <a href="tel:+9779714040196">+977 9714040196</a> · New Baneshwor, Kathmandu</p>
</div></section>
`
