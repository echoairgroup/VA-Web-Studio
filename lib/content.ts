export const navigation = [
  { href: "/work", label: "Selected work" },
  { href: "/services", label: "What I build" },
  { href: "/platform-preview", label: "Platform preview" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
];

export const services = [
  { number: "01", title: "Airline websites", description: "A clear, distinctive home for your virtual airline — from the first introduction to fleet, routes, recruitment and community pages.", items: ["Bespoke page design", "Responsive layouts", "Content structure", "Accessible components"] },
  { number: "02", title: "Pilot platforms", description: "Private areas built around how your pilots join, manage their profiles and take part in the airline.", items: ["Accounts and roles", "Pilot profiles", "Personal dashboards", "Flight history and achievements"] },
  { number: "03", title: "Operations tools", description: "Purpose-built workflows for bookings, flight records, fleet information and the day-to-day running of a virtual airline.", items: ["Flight booking and logging", "Fleet and route data", "Admin tools", "Custom operational workflows"] },
  { number: "04", title: "Backend and data", description: "The foundations behind the interface: a structured database, secure access rules and dependable server-side logic.", items: ["PostgreSQL databases", "Authentication and permissions", "Data validation", "Backups and maintenance planning"] },
  { number: "05", title: "External integrations", description: "Connect existing aviation and community services where a supported API and the required access are available.", items: ["SimBrief workflows", "Discord integrations", "Aviation APIs", "Scheduled data synchronisation"] },
  { number: "06", title: "Custom development", description: "A feature that does not fit a standard list can be scoped as its own part of the project.", items: ["Bespoke dashboards", "Internal tools", "Migration planning", "Future expansion"] },
];

export const processSteps = [
  { number: "01", title: "Tell me about your airline", description: "Complete the project request with your current setup, visual preferences, required pages and the functions you have in mind." },
  { number: "02", title: "Review and scope", description: "I review the brief, check technical dependencies and come back with questions where a requirement needs clarification." },
  { number: "03", title: "Agree the plan", description: "You receive a clear scope, deliverables, estimated schedule and any agreed costs before development begins." },
  { number: "04", title: "Design and build", description: "The design, frontend, backend and database are developed against the agreed requirements, with progress shared at defined points." },
  { number: "05", title: "Test and hand over", description: "The finished work is checked, reviewed with you and handed over with the access and documentation agreed for the project." },
];

export const faqs = [
  { question: "Do you only work with virtual airlines?", answer: "Virtual airlines are the focus of VA Web Studio. That specialisation helps me understand the terminology, community and operational workflows behind a VA website." },
  { question: "Can you build more than a normal website?", answer: "Yes. A project can include a private pilot area, authentication, database-backed pages, booking workflows, administration tools and other custom features. The exact scope is agreed after reviewing the request." },
  { question: "Can I request a completely custom design?", answer: "Yes. Your airline's brand, audience and preferences guide the design. You can share colours, a logo, reference websites and examples of what you like." },
  { question: "Can you connect SimBrief, NewSky or Discord?", answer: "Potentially. An integration depends on the service's current API, access permissions and the data it makes available. I verify those requirements before promising an integration." },
  { question: "How much does a website cost?", answer: "There is no one-size-fits-all price. A content-focused website and a full platform with accounts, operations and custom integrations require different amounts of work. Each suitable request is reviewed individually." },
  { question: "Do you ever take on free projects?", answer: "Occasionally, I may select a community project to develop without a development fee. Those projects are limited and selected based on the scope, learning value and fit. A request is not automatically accepted as a free project." },
  { question: "Do I need to have a domain or hosting already?", answer: "No. You can tell me what you already have in the request form. Domain ownership, hosting, ongoing provider costs and account access are discussed before the project begins." },
  { question: "Who owns the website and its content after delivery?", answer: "Ownership, source-code access, third-party licences, domain control and handover arrangements are written into the project agreement before development starts. They are not assumed from the submission of a request." },
];

export const portfolioProject = {
  name: "Echo Air Group",
  category: "Owner-built virtual airline",
  year: "Ongoing project",
  description: "A virtual airline project developed from the operator's own experience: a branded public website supported by airline-specific pages and operational tools.",
  details: "Echo Air Group is the project that led to VA Web Studio. It is built and maintained as a real virtual airline, giving the developer first-hand context for the requirements that VA owners bring to a website project.",
  url: "https://echoairgroup.github.io/",
  features: ["Airline identity and public information", "Fleet and route presentation", "Route Centre and operational tools", "Pilot-facing website areas"],
  note: "This is the developer's own airline project, not a client commission. The live website is the best place to inspect its current state.",
};

export const conceptProject = {
  name: "Arclight Virtual Airways",
  category: "Independent design concept",
  year: "2026",
  description: "A separately built fictional virtual airline website, created to demonstrate how a distinctive airline identity can carry through a complete multi-page digital experience.",
  details: "Arclight is a fictional portfolio concept rather than a client airline. It was designed and built as a separate website, with its own visual identity, fleet and destination pages, a pilot-centre concept and a clear onboarding journey. Its sample airline information is illustrative and it does not operate real-world flights.",
  url: "https://arclight-virtual-airways.vercel.app/?x-vercel-protection-bypass=zUjUMtAVY5CW77GOZJrmBMQW1pj9vZag",
  features: [
    "Distinctive visual identity and responsive page system",
    "Fleet catalogue with working search and category filters",
    "Destination directory with route search",
    "Pilot-centre interface concept",
    "Recruitment and onboarding information pages",
  ],
  note: "Fictional design and development concept. It is not a real airline, client commission or operational booking platform.",
};
