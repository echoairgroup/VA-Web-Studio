import type { ProjectRequestPayload } from "@/lib/validation";

type BriefRequest = {
  request_code: string;
  airline_name: string;
  contact_name: string;
  contact_email: string;
  status: string;
  budget_range: string | null;
  target_timeline: string | null;
  created_at: string;
  payload: ProjectRequestPayload;
};

function section(title: string, lines: string[]) {
  return ["## " + title, "", ...lines, ""];
}

function value(label: string, content: string | string[] | undefined | null) {
  const normalized = Array.isArray(content) ? content.join(", ") : content;
  return "- **" + label + ":** " + (normalized && normalized.trim() ? normalized : "Not provided");
}

export function buildProjectBrief(request: BriefRequest) {
  const p = request.payload;
  const lines = [
    "# VA Web Studio — Project requirements",
    "",
    "**Reference:** " + request.request_code,
    "**Submitted:** " + new Date(request.created_at).toISOString(),
    "**Status:** " + request.status,
    "",
    ...section("01. Airline overview", [
      value("Airline", p.airline.name), value("Callsign", p.airline.callsign),
      value("IATA", p.airline.iata), value("Country / region", p.airline.country),
      value("Existing website", p.airline.website), value("Discord", p.airline.discord),
      value("Community size", p.airline.communitySize), value("Simulators", p.airline.simulators),
      "", p.airline.description || "No description provided.",
    ]),
    ...section("02. Existing setup", [
      value("Has website", p.current.hasWebsite), value("Website URL", p.current.websiteUrl),
      value("Existing systems", p.current.existingSystems), value("Keep / migrate", p.current.keepOrMigrate),
    ]),
    ...section("03. Project goals", [
      value("Project type", p.goals.projectType), value("Primary goal", p.goals.primaryGoal),
      value("Success definition", p.goals.successDefinition), value("Additional context", p.goals.additionalContext),
    ]),
    ...section("04. Brand and design", [
      value("Primary colour", p.brand.primaryColor), value("Secondary colour", p.brand.secondaryColor),
      value("Accent colour", p.brand.accentColor), value("Theme", p.brand.theme),
      value("Style", p.brand.style), value("Typography", p.brand.typography),
      value("Reference websites", p.brand.references), value("Design notes", p.brand.designNotes),
    ]),
    ...section("05. Website structure", [
      value("Requested pages", p.pages), value("Custom pages", p.customPages),
    ]),
    ...section("06. Functionality", [
      value("Selected features", p.features), "",
      ...Object.entries(p.featureDetails).map(([key, detail]) => value(key, detail)),
    ]),
    ...section("07. Accounts and permissions", [
      value("User roles", p.accounts.roles), value("Registration", p.accounts.registration),
      value("Login methods", p.accounts.loginMethods), value("Access rules", p.accounts.accessRules),
    ]),
    ...section("08. Backend and integrations", [
      value("Data to store", p.backend.dataToStore), value("Integrations", p.backend.integrations),
      value("Integration details", p.backend.integrationDetails), value("Synchronisation", p.backend.syncNeeds),
    ]),
    ...section("09. Assets", [value("Asset notes", p.assets.notes)]),
    ...section("10. Hosting and domain", [
      value("Domain status", p.hosting.domainStatus), value("Domain", p.hosting.domain),
      value("Hosting status", p.hosting.hostingStatus), value("Provider preference", p.hosting.providerPreference),
      value("Migration notes", p.hosting.migrationNotes),
    ]),
    ...section("11. Budget and timeline", [
      value("Budget", request.budget_range), value("Timeline", request.target_timeline),
      value("Target date", p.plan.deadline), value("Support", p.plan.support),
      value("Additional requirements", p.plan.extraRequirements),
    ]),
    ...section("12. Contact", [
      value("Contact", request.contact_name), value("Email", request.contact_email),
      value("Discord", p.contact.discord), value("Preferred contact", p.contact.preferredContact),
      value("Message", p.contact.message),
    ]),
    "---", "",
    "This briefing records the information supplied by the requester. Technical feasibility, external API access, scope, pricing and delivery dates must be reviewed and agreed separately before development starts.",
    "",
  ];

  return lines.join("\n");
}