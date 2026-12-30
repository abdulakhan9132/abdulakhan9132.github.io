/** Abdulla Khan — UI/UX & Product Designer, AI Engineer and graphic designer portfolio content.
 * Truth rules: design explorations are labelled Concept; no invented
 * metrics, titles or employers. Updated 26 Dec 2026. */

export const PERSONAL_INFO = {
  name: "Abdulla Khan",
  creditName: "Abdullah Khan Suri",
  role: "UI/UX & Product Designer + AI Engineer · Graphic Designer",
  location: "Bengaluru, India",
  headline: "Design with character — for products people trust.",
  subheadline: "I'm Abdulla Khan, a UI/UX & Product Designer in Bengaluru with 2+ years of design experience. I design clear interfaces, thoughtful digital products — including AI products — and expressive graphics.",
  availability: "Open to UI/UX & Product Designer roles + freelance · Bengaluru on-site / remote elsewhere · Can join immediately",
  email: "abdullakhan9132@gmail.com",
  linkedin: "https://linkedin.com/in/abdulla-khan-suri",
  behance: "https://behance.net/abdullakhan68",
  resume: "/resume/Abdulla_Khan_Suri_Resume.pdf",
  meta: [
    {label: "Role", value: "UI/UX & Product Designer"},
    {label: "Availability", value: "Open to roles + freelance"},
    {label: "Base", value: "Bengaluru, India (IST)"}
  ]
};

export const CAPABILITIES = [
  {id: "product-design", title: "Product Design", summary: "Turning complex problems into clear product flows, information architecture and design systems."},
  {id: "ui-ux", title: "UI/UX Design", summary: "Wireframes, responsive layouts, micro-interactions and high-fidelity prototypes ready for developer handoff."},
  {id: "ai-product-design", title: "AI Product Design", summary: "Designing AI experiences people can trust: clear states, explainable choices and undoable actions."},
  {id: "graphic-design", title: "Graphic Design & Identity", summary: "Posters, brand identity and expressive visual art with Photoshop & Illustrator."}
];

export const SERVICES = [
  {title: "Product UI/UX", detail: "Web and mobile product design — flows, UI, design systems and developer-ready handoff."},
  {title: "Graphic & branding", detail: "Posters, social media design and visual identity with a strong typographic voice."},
  {title: "AI product design", detail: "AI assistant and dashboard experiences designed around trust: states, guardrails and clear control."}
];

/** Case-study content for the design explorations shown on the site.
 * All are independent concepts — labelled as such everywhere. */
export const CASE_STUDIES = {
  "sahay-ai": {
    filter: "Mobile", type: "Concept", role: "UI/UX & Product Designer", year: "2026",
    tools: ["Figma", "Mobile UI", "AI product design"],
    behance: "https://www.behance.net/gallery/260490221/Sahay-AI-An-Assistant-That-Asks-First",
    problem: "Daily tasks pile up and things get forgotten — but AI assistants that act on their own create a new fear: what did it send, book or change without asking? Sahay (sa-HAAY, meaning help/support) explores an assistant that prepares the work, then asks permission before anything happens.",
    flow: [
      ["User speaks", "“Reschedule my dentist to Friday” — by voice or text, from one simple home screen."],
      ["Sahay prepares", "The assistant drafts the change and shows exactly what will happen."],
      ["Sahay asks first", "“Nothing sent yet.” The user reviews, edits or cancels — nothing moves without approval."],
      ["Done, with undo", "One tap approves. The task lands in history, where it can be undone. Tasks done. Control stays with you."]
    ],
    decisions: [
      ["Ask before acting", "Approval is the product. Every outward action pauses at a clear permission step, so trust is built into the flow, not added as a setting."],
      ["Simple and bold", "Maximum five blocks per screen, one primary action, huge bold questions and 40%+ empty space. Home and chat-start are the same screen — no dashboard, no widgets."],
      ["Voice with one orb", "Voice is one large violet orb, one status word and one mic control, in off-white/black/violet — calm, readable and unmistakably Sahay."]
    ],
    outcome: "A complete mobile AI-assistant concept — onboarding, login/OTP, home, voice, approval, history, settings and system sheet. Independent concept with fictional data; no users, client or metrics are claimed.",
    scope: "AI assistant concept · 12 mobile screens"
  },
  "metrosaathi": {
    filter: "Mobile", type: "Concept", role: "UI/UX & Product Designer", year: "2026",
    tools: ["Figma", "Photoshop", "Mobile UI"],
    behance: "https://www.behance.net/gallery/260673533/MetroSaathi-Reach-Calm-Not-Just-Fast-Transit-App",
    problem: "Bengaluru metro apps tell you the fastest route, but not the calmest one — which coach is crowded, where to stand, how hard the Majestic interchange really is, or what happens underground with no signal. MetroSaathi explores a planner that helps you reach calm, not just fast.",
    flow: [
      ["Choose the route", "Indiranagar to Peenya: Fastest 42 minutes vs Calmer 49 minutes, compared honestly side by side."],
      ["Stand in the right place", "Crowd by coach and door — Coach 3, Door 2 — shown before the train arrives."],
      ["Change without guessing", "The Majestic interchange is broken into simple steps with walking time."],
      ["Travel offline", "The saved journey keeps working in tunnels, through to arrival and last-mile."]
    ],
    decisions: [
      ["Calm is a route option", "Fastest is not always best. A calmer, less crowded route is offered as an equal choice, with the extra minutes stated plainly."],
      ["Crowd where you stand", "Crowd information is given by coach and door, not as a vague 'busy' label — so the decision happens on the platform, not inside a packed coach."],
      ["One train, every station", "A single long metro travels the case-study track and stops at each station. In this portfolio it moves as you scroll the work section and pauses at each project station."]
    ],
    outcome: "A complete Bengaluru metro concept — search, route choice, coach crowd, interchange, live journey, offline saved trip and arrival. Independent concept with fictional data; no users, client or metrics are claimed. Full case study published on Behance.",
    scope: "Transit concept · 7 mobile screens · Behance case study"
  },

  "clientdesk": {
    filter: "Enterprise", type: "Concept", role: "UI/UX & Product Designer", year: "2026",
    tools: ["Figma", "Photoshop", "Dashboard UX"],
    behance: "https://www.behance.net/gallery/260490309/ClientDesk-CRM-No-Customer-Quietly-Forgotten",
    problem: "Small teams lose customers quietly: a follow-up slips, an account goes silent for two weeks, and nobody notices until the deal is gone. ClientDesk explores a CRM where today comes first and quiet customers are impossible to miss.",
    flow: [
      ["9:00 — who first?", "215 customers, one clear answer: overdue follow-ups at the top, always."],
      ["9:10 — answer the late one", "Sharma Textiles, 9 days late, is called and logged in one place."],
      ["9:24 — move the deal", "Proposal becomes negotiation on a kanban that shows value, not just cards."],
      ["11:30 — pull back the quiet", "Kaveri has been silent 15 days. ClientDesk flags the silence before it becomes a loss."]
    ],
    decisions: [
      ["Overdue first, always", "The dashboard is ordered by urgency, not alphabet or recency. The riskiest customer is the first thing seen every morning."],
      ["Silence is a signal", "Days-since-contact is shown as a staleness warning, so 'quiet' becomes visible work instead of invisible risk."],
      ["Graphs that explain themselves", "Every chart is labelled in plain words — call at 11 AM, customers reply — with values on the bars, not hidden in tooltips."]
    ],
    outcome: "A complete CRM concept — dashboard, customers, detail, form, kanban, reports, empty/loading states, settings and system sheet. Independent concept with fictional data; no users, client or metrics are claimed. Full case study published on Behance.",
    scope: "CRM concept · 11 desktop screens · Behance case study"
  },
  "arven": {
    filter: "Web", type: "Concept", role: "UI/UX & Product Designer", year: "2025–26",
    tools: ["Figma", "Responsive UI", "Art direction"],
    problem: "Residential websites often feel like listings, not places. ARVEN explores how warm materials, architectural photography and a calm enquiry path can make a home feel considered before a visit is booked.",
    decisions: [
      ["Calm before conversion", "The page leads with space and material, not forms. Enquiry actions stay quiet and consistent so the photography does the persuading."],
      ["One path, no dead ends", "Discovery, detail and enquiry follow a single reading order with the same call to action repeated at natural pauses."],
      ["Type as architecture", "Large, light headlines with generous spacing mirror the product: minimal, warm and unhurried."]
    ],
    outcome: "A complete responsive residential website concept — discovery to enquiry — designed end to end. Independent concept; no client or sales metrics are claimed.",
    scope: "Web concept · full page flow"
  },
  "nova-deals": {
    filter: "Web", type: "Concept", role: "UI/UX & Product Designer", year: "2025–26",
    tools: ["Figma", "Design system", "E-commerce UX"],
    problem: "Fashion commerce loses people between discovery and product detail: inconsistent cards, unclear pricing and no visual system. NovaDeals explores a cohesive store where good style has less friction.",
    decisions: [
      ["One card system everywhere", "Product cards keep the same image ratio, price position and action placement across home, listing and detail, so scanning stays effortless."],
      ["Price and offer clarity", "Discounts and final price are shown together, never hidden behind hover or a second screen."],
      ["Desktop and mobile, same system", "The layout re-composes for mobile instead of shrinking, keeping touch targets and hierarchy intact."]
    ],
    outcome: "A fashion commerce concept connecting discovery, product detail and a reusable visual system across desktop and mobile. Independent concept; no sales metrics are claimed.",
    scope: "E-commerce concept · desktop + mobile"
  },
  "gitfit": {
    filter: "Mobile", type: "Concept", role: "UI/UX & Product Designer", year: "2025–26",
    tools: ["Figma", "Mobile UI", "Visual identity"],
    problem: "Fitness apps ask for too much attention mid-workout. GITFIT explores a confident mobile experience where workout discovery and progress stay clear with one thumb and tired eyes.",
    decisions: [
      ["One-thumb first", "Primary actions sit in the lower half of the screen, reachable between sets without regripping the phone."],
      ["High contrast, low light", "A dark, bold visual identity keeps numbers readable on a gym floor and gives the product its energy."],
      ["Progress you can see", "Streaks and weekly goals are visual first — a glance answers 'am I on track?' without opening reports."]
    ],
    outcome: "A mobile fitness concept: visual identity, workout discovery and clear everyday interfaces. Independent concept; no user or retention metrics are claimed.",
    scope: "Mobile concept · identity + app UI"
  },
  "enterprise-dashboard": {
    filter: "Enterprise", type: "Concept", role: "UI/UX & Product Designer", year: "2025–26",
    tools: ["Figma", "Dashboard UX", "Data visualization"],
    problem: "Enterprise dashboards bury the right information under dense tables and equal-weight widgets. This exploration asks: what if hierarchy, not volume, decided what you see first?",
    decisions: [
      ["Hierarchy before density", "Key numbers get size and space; supporting detail steps back. The eye lands on risk and status before reading a single row."],
      ["Status you can scan", "Consistent status colour and labelling across executive, supplier and engineering views means one learned language everywhere."],
      ["Tables that respect context", "Sticky headers, clear row grouping and restrained zebra contrast keep long datasets readable without losing your place."]
    ],
    outcome: "A family of enterprise dashboard concepts — executive, supplier and engineering interfaces — focused on legibility and navigation. Independent concept; no business metrics are claimed.",
    scope: "Enterprise concept · 6 dashboard screens"
  }
};

export const PROJECTS = Object.entries(CASE_STUDIES).map(([id, c]) => ({
  id, type: c.type, role: c.role, year: c.year, tools: c.tools,
  problem: c.problem, decisions: c.decisions, outcome: c.outcome, scope: c.scope
}));

export const EXPERIENCE_EDUCATION = [
  {
    period: "November 2026", role: "Product Designer", company: "Apex AI Arabia (remote, international team)",
    location: "Remote from Bengaluru", type: "Work Experience",
    points: ["Most recently, I joined Apex AI Arabia in November 2026, working remotely with an international team on AI product design."]
  },
  {
    period: "September 2025 – November 2026", role: "UI/UX & Graphic Designer", company: "Indo-Sakura Software Japan",
    location: "Bengaluru, India", type: "Work Experience",
    points: [
      "Owned end-to-end design for web and mobile features: user flows, wireframes, high-fidelity UI and interactive prototypes for stakeholder review.",
      "Built reusable Figma components, variants and design-system tokens for scalable enterprise UI.",
      "Improved information architecture, navigation and responsive layouts across active product interfaces.",
      "Prepared structured design specifications and redlines for developer handoff."
    ]
  },
  {
    period: "September 2024 – Present", role: "Freelance Product, UI/UX & Graphic Designer", company: "Freelance",
    location: "Bengaluru / Remote", type: "Work Experience",
    points: ["Designing app UI/UX, websites, branding and social media graphics for clients and independent product explorations."]
  },
  {
    period: "2021 – 2024", role: "Bachelor of Computer Applications (BCA)", company: "Arunodaya University",
    location: "India", type: "Education",
    points: ["Computer applications foundation — Python and JavaScript basics — that supports designing products developers can actually build."]
  }
];

export const FAQ = [
  ["Where are you based, and can you work remotely?", "I'm in Bengaluru (IST). On-site in Bengaluru, remote anywhere else. I already work with international teams remotely."],
  ["When can you start?", "Immediately. I'm open to Product/UI-UX roles and freelance projects now."],
  ["How do you use AI in your design work?", "As a tool for exploration and speed — research, variations, prototyping — with design judgement, spacing and final decisions kept human and explainable."],
  ["Can you work under NDA?", "Yes. Client and company work stays confidential; anything shown here is either public or labelled as an independent concept."]
];

export const SKILLS = {
  designTools: ["Figma", "Framer", "Adobe XD", "Photoshop", "Illustrator", "Affinity"],
  capabilities: ["Product Design", "UI/UX Design", "Graphic Design", "Interaction Design", "Design Systems", "User Flows", "Wireframing", "Responsive Web Design", "Developer Handoff", "Information Architecture"],
  technical: ["HTML", "CSS", "JavaScript", "GitHub"]
};


export const GITHUB = "https://github.com/abdulakhan9132";
export const MODES = [
  {id:"design", label:"Product Design", headline:"I design AI products people trust.", proof:"UI/UX case studies on Behance — Sahay AI, ClientDesk, MetroSaathi."},
  {id:"ai", label:"AI Engineering", headline:"I build RAG & agent systems.", proof:"Local-first AI: Ollama, ChromaDB, FastAPI — evaluated, not just claimed."},
  {id:"graphics", label:"Graphics", headline:"I make visuals with character.", proof:"25 posters, identity and visual explorations."}
];
export const AI_PROJECTS = [
  {id:"axen-rag", title:"AXEN RAG Agent", kind:"RAG system · local-first", year:"2026",
   summary:"A retrieval-augmented agent that answers from documents with citations — and says it does not know when the documents do not.",
   stack:["Python","Ollama","ChromaDB","FastAPI","Qwen","Gemma"],
   metrics:[["29/30","answers manually correct (Qwen)"],["66.7%","citation rate · 20/30"],["5/5","unanswerable questions refused"],["10.11s","median latency"]],
   architecture:["Documents chunked & embedded into ChromaDB","Retrieval returns cited passages, not vibes","Local LLM via Ollama answers only from sources","Evaluation set scored by hand, published in repo"],
   github:"https://github.com/abdulakhan9132/axen-rag-agent"},
  {id:"axen-ai", title:"AXEN.AI Transformer", kind:"Transformer from scratch", year:"2026",
   summary:"A transformer built and trained to understand the architecture from the inside — tokenisation, attention and generation, not just API calls.",
   stack:["Python","PyTorch","Transformers","Hugging Face tokenizers"],
   metrics:[["From scratch","attention implemented, not imported"],["Local","trained & run on own hardware"]],
   architecture:["Tokenizer trained on corpus","Multi-head self-attention blocks","Training loop with checkpointing","Generation with sampling controls"],
   github:"https://github.com/abdulakhan9132/AXEN.AI"},
  {id:"zen", title:"Zen v0.3.0", kind:"Programming language", year:"2026",
   summary:"A minimal, readable programming language in pure Python for learning coding and building AI models in pure .zen — ZenNum arrays and ZenNet neural networks, no numpy or torch.",
   stack:["Python","Language design","Neural networks"],
   metrics:[["v0.3.0","released Nov 2026"],["CPU-only","small datasets, honest limits"],["Pure .zen","ZenNum + ZenNet, no numpy/torch"]],
   architecture:["Lexer, parser and interpreter in Python","ZenNum: numbers and arrays","ZenNet: neural networks in pure Zen","Readable syntax first, speed later"],
   github:"https://github.com/abdulakhan9132/zen-lang"}
];
export const QUALIFICATIONS = {
  design:["Figma · Framer · Adobe XD","Photoshop · Illustrator · Affinity","Design systems & developer handoff","Behance case studies: Sahay, ClientDesk, MetroSaathi"],
  ai:["Python · FastAPI · JavaScript","Ollama · ChromaDB · RAG · agents","PyTorch · Transformers · Hugging Face","GitHub: axen-rag-agent, AXEN.AI, zen-lang"],
  note:"BCA, Arunodaya University (2021–2024). AI work is local systems — no cloud platforms claimed. Udemy ML/Python courses in progress, not completed certifications."
};
