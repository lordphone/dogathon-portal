export const ROLES = ["seeker", "shelter", "center", "volunteer"] as const;
export type Role = (typeof ROLES)[number];

export const SEEKER_KINDS = ["adopter", "foster", "sitter"] as const;
export type SeekerKind = (typeof SEEKER_KINDS)[number];

export const DOG_STATUSES = [
  "intake",
  "medical_hold",
  "available",
  "fostered",
  "in_transport",
  "pending_adoption",
  "adopted",
] as const;
export type DogStatus = (typeof DOG_STATUSES)[number];

export const TIMELINE_TYPES = [
  "found",
  "intake",
  "medical_update",
  "status_change",
  "transfer",
  "foster_placed",
  "transport",
  "application",
  "posted",
  "adopted",
  "note",
] as const;
export type TimelineType = (typeof TIMELINE_TYPES)[number];

export const APPLICATION_TYPES = ["adopt", "foster", "sit"] as const;
export type ApplicationType = (typeof APPLICATION_TYPES)[number];

export const APPLICATION_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "withdrawn",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const POSTING_STATUSES = ["draft", "published", "archived"] as const;
export type PostingStatus = (typeof POSTING_STATUSES)[number];

export const TASK_TYPES = ["transport", "clinic", "event", "other"] as const;
export type TaskType = (typeof TASK_TYPES)[number];

export const TASK_STATUSES = ["open", "claimed", "done"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export type OrgKind = "shelter" | "center";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  seekerKind?: SeekerKind;
  orgId?: string;
};

export type Org = {
  id: string;
  name: string;
  kind: OrgKind;
  city: string;
};

export type MedicalRecord = {
  conditions: string[];
  medications: string[];
  vaccinated: boolean;
  spayNeuter: boolean | null;
  lastVetVisit: string | null;
  notes: string;
};

export type Dog = {
  id: string;
  name: string;
  breed: string;
  sex: "male" | "female" | "unknown";
  approxAge: string;
  foundDate: string | null;
  foundLocation: string | null;
  intakeDate: string;
  status: DogStatus;
  orgId: string;
  currentLocation: string;
  medical: MedicalRecord;
};

export type TimelineEvent = {
  id: string;
  dogId: string;
  at: string;
  type: TimelineType;
  actorId: string;
  summary: string;
  data?: Record<string, unknown>;
};

export type Application = {
  id: string;
  dogId: string;
  applicantId: string;
  type: ApplicationType;
  status: ApplicationStatus;
  message: string;
  createdAt: string;
};

export type Posting = {
  id: string;
  dogId: string;
  orgId: string;
  title: string;
  body: string;
  status: PostingStatus;
  createdAt: string;
};

export type Task = {
  id: string;
  type: TaskType;
  title: string;
  dogId: string | null;
  orgId: string;
  status: TaskStatus;
  assigneeId: string | null;
  pickup: string | null;
  dropoff: string | null;
  scheduledAt: string | null;
  notes: string;
};

export const PORTAL_PATH: Record<Role, string> = {
  seeker: "/portals/seekers",
  shelter: "/portals/shelter",
  center: "/portals/center",
  volunteer: "/portals/volunteers",
};

export const PORTAL_LABEL: Record<Role, string> = {
  seeker: "Homes",
  shelter: "Shelter",
  center: "Adoption desk",
  volunteer: "Volunteers",
};
