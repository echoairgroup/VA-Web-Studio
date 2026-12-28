export const requestStatuses = [
  "new",
  "reviewing",
  "awaiting_information",
  "proposal_sent",
  "accepted",
  "in_development",
  "client_review",
  "completed",
  "declined",
  "archived",
] as const;

export type RequestStatus = (typeof requestStatuses)[number];

export const requestStatusLabels: Record<RequestStatus, string> = {
  new: "New request",
  reviewing: "Under review",
  awaiting_information: "Awaiting information",
  proposal_sent: "Proposal sent",
  accepted: "Accepted",
  in_development: "In development",
  client_review: "Client review",
  completed: "Completed",
  declined: "Declined",
  archived: "Archived",
};
