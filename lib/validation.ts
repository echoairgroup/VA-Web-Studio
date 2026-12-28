import { z } from "zod";

const shortText = z.string().trim().max(500);
const longText = z.string().trim().max(5000);

export const projectRequestSchema = z.object({
  airline: z.object({
    name: z.string().trim().min(2).max(100),
    callsign: z.string().trim().min(2).max(6),
    iata: shortText.optional(),
    country: shortText,
    website: z.string().trim().max(300),
    discord: z.string().trim().max(300),
    description: longText,
    simulators: z.array(z.string().max(60)).max(12),
    communitySize: shortText,
  }),
  current: z.object({
    hasWebsite: z.enum(["yes", "no", "in-progress", ""]),
    websiteUrl: z.string().trim().max(300),
    existingSystems: longText,
    keepOrMigrate: longText,
  }),
  goals: z.object({
    projectType: shortText,
    primaryGoal: shortText,
    successDefinition: longText,
    additionalContext: longText,
  }),
  brand: z.object({
    primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    secondaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    theme: shortText,
    style: shortText,
    typography: shortText,
    references: longText,
    designNotes: longText,
  }),
  pages: z.array(z.string().max(100)).max(40),
  customPages: longText,
  features: z.array(z.string().max(100)).max(60),
  featureDetails: z.record(z.string(), z.string().max(2500)),
  accounts: z.object({
    roles: z.array(z.string().max(80)).max(20),
    registration: shortText,
    accessRules: longText,
    loginMethods: z.array(z.string().max(80)).max(10),
  }),
  backend: z.object({
    dataToStore: longText,
    integrations: z.array(z.string().max(100)).max(20),
    integrationDetails: longText,
    syncNeeds: longText,
  }),
  assets: z.object({ notes: longText }),
  hosting: z.object({
    domainStatus: shortText,
    domain: z.string().trim().max(300),
    hostingStatus: shortText,
    providerPreference: shortText,
    migrationNotes: longText,
  }),
  plan: z.object({
    budget: shortText,
    timeline: shortText,
    deadline: z.string().trim().max(100),
    support: shortText,
    extraRequirements: longText,
  }),
  contact: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    discord: z.string().trim().max(100),
    preferredContact: shortText,
    message: longText,
  }),
});

export type ProjectRequestPayload = z.infer<typeof projectRequestSchema>;

export { requestStatuses, requestStatusLabels } from "@/lib/status";
export type { RequestStatus } from "@/lib/status";