import type {
  Application,
  ApplicationStatus,
  ApplicationType,
  Dog,
  DogStatus,
  MedicalRecord,
  Org,
  Posting,
  PostingStatus,
  Task,
  TaskType,
  TimelineEvent,
  TimelineType,
  User,
} from "@/lib/types";

export type Store = {
  users: User[];
  orgs: Org[];
  dogs: Dog[];
  events: TimelineEvent[];
  applications: Application[];
  postings: Posting[];
  tasks: Task[];
};

const g = globalThis as typeof globalThis & { __dogathon?: Store };

function seed(): Store {
  const orgs: Org[] = [
    {
      id: "org_bay",
      name: "Bay Area Canine Rescue",
      kind: "shelter",
      city: "Oakland",
    },
    {
      id: "org_tails",
      name: "Happy Tails Adoption Center",
      kind: "center",
      city: "San Francisco",
    },
  ];

  const users: User[] = [
    {
      id: "user_maya",
      name: "Maya Chen",
      email: "maya@example.com",
      role: "seeker",
      seekerKind: "adopter",
    },
    {
      id: "user_jordan",
      name: "Jordan Hale",
      email: "jordan@example.com",
      role: "seeker",
      seekerKind: "foster",
    },
    {
      id: "user_sam",
      name: "Sam Ortiz",
      email: "sam@example.com",
      role: "seeker",
      seekerKind: "sitter",
    },
    {
      id: "user_priya",
      name: "Priya Shah",
      email: "priya@rescue.example",
      role: "shelter",
      orgId: "org_bay",
    },
    {
      id: "user_ellis",
      name: "Ellis Ward",
      email: "ellis@happytails.example",
      role: "center",
      orgId: "org_tails",
    },
    {
      id: "user_chris",
      name: "Chris Kim",
      email: "chris@volunteer.example",
      role: "volunteer",
    },
  ];

  const dogs: Dog[] = [
    {
      id: "dog_noodle",
      name: "Noodle",
      breed: "Beagle mix",
      sex: "female",
      approxAge: "3 years",
      foundDate: "2026-07-12",
      foundLocation: "Lake Merritt, Oakland",
      intakeDate: "2026-07-13",
      status: "available",
      orgId: "org_bay",
      currentLocation: "Bay Area Canine Rescue — kennel 4",
      medical: {
        conditions: ["mild hip dysplasia"],
        medications: ["glucosamine"],
        vaccinated: true,
        spayNeuter: false,
        lastVetVisit: "2026-07-20",
        notes: "Limps after long walks. Fine for an apartment with short outings.",
      },
    },
    {
      id: "dog_pepper",
      name: "Pepper",
      breed: "Pit mix",
      sex: "male",
      approxAge: "1 year",
      foundDate: "2026-08-18",
      foundLocation: "I-880 frontage, San Leandro",
      intakeDate: "2026-08-18",
      status: "medical_hold",
      orgId: "org_bay",
      currentLocation: "Bay Area Canine Rescue — isolation",
      medical: {
        conditions: ["kennel cough"],
        medications: ["doxycycline"],
        vaccinated: false,
        spayNeuter: null,
        lastVetVisit: "2026-08-19",
        notes: "Do not move into general pop until cleared.",
      },
    },
    {
      id: "dog_moose",
      name: "Moose",
      breed: "Lab mix",
      sex: "male",
      approxAge: "5 years",
      foundDate: "2026-06-02",
      foundLocation: "Owner surrender — Richmond",
      intakeDate: "2026-06-03",
      status: "fostered",
      orgId: "org_bay",
      currentLocation: "Foster home — Jordan Hale",
      medical: {
        conditions: ["chicken allergy"],
        medications: [],
        vaccinated: true,
        spayNeuter: true,
        lastVetVisit: "2026-07-01",
        notes: "Grain-inclusive, no chicken. Great with kids.",
      },
    },
  ];

  const events: TimelineEvent[] = [
    {
      id: "evt_1",
      dogId: "dog_noodle",
      at: "2026-07-12T15:40:00.000Z",
      type: "found",
      actorId: "user_priya",
      summary: "Found near Lake Merritt, no tags.",
      data: { foundLocation: "Lake Merritt, Oakland" },
    },
    {
      id: "evt_2",
      dogId: "dog_noodle",
      at: "2026-07-13T10:05:00.000Z",
      type: "intake",
      actorId: "user_priya",
      summary: "Intake at Bay Area Canine Rescue.",
    },
    {
      id: "evt_3",
      dogId: "dog_noodle",
      at: "2026-07-20T18:12:00.000Z",
      type: "medical_update",
      actorId: "user_priya",
      summary: "Vet noted mild hip dysplasia. Started glucosamine.",
    },
    {
      id: "evt_4",
      dogId: "dog_noodle",
      at: "2026-08-01T16:00:00.000Z",
      type: "posted",
      actorId: "user_ellis",
      summary: "Published adoption posting.",
    },
    {
      id: "evt_5",
      dogId: "dog_noodle",
      at: "2026-08-01T16:01:00.000Z",
      type: "status_change",
      actorId: "user_ellis",
      summary: "Status set to available.",
      data: { status: "available" },
    },
    {
      id: "evt_6",
      dogId: "dog_pepper",
      at: "2026-08-18T08:20:00.000Z",
      type: "found",
      actorId: "user_priya",
      summary: "Picked up off I-880 frontage.",
    },
    {
      id: "evt_7",
      dogId: "dog_pepper",
      at: "2026-08-18T11:00:00.000Z",
      type: "intake",
      actorId: "user_priya",
      summary: "Intake. Immediate isolation for cough.",
    },
    {
      id: "evt_8",
      dogId: "dog_moose",
      at: "2026-06-03T14:00:00.000Z",
      type: "intake",
      actorId: "user_priya",
      summary: "Owner surrender. Vaccines current.",
    },
    {
      id: "evt_9",
      dogId: "dog_moose",
      at: "2026-06-20T17:30:00.000Z",
      type: "foster_placed",
      actorId: "user_priya",
      summary: "Placed with foster Jordan Hale.",
    },
  ];

  const applications: Application[] = [
    {
      id: "app_1",
      dogId: "dog_noodle",
      applicantId: "user_maya",
      type: "adopt",
      status: "pending",
      message: "Quiet apartment, work from home, nearby vet already lined up.",
      createdAt: "2026-08-10T19:22:00.000Z",
    },
  ];

  const postings: Posting[] = [
    {
      id: "post_1",
      dogId: "dog_noodle",
      orgId: "org_tails",
      title: "Noodle is looking for a soft couch",
      body: "Sweet beagle mix. Short walks, lots of naps. Has mild hip dysplasia — already documented.",
      status: "published",
      createdAt: "2026-08-01T16:00:00.000Z",
    },
  ];

  const tasks: Task[] = [
    {
      id: "task_1",
      type: "transport",
      title: "Moose: foster home → Happy Tails for weekend meetup",
      dogId: "dog_moose",
      orgId: "org_tails",
      status: "open",
      assigneeId: null,
      pickup: "Foster home, Berkeley",
      dropoff: "Happy Tails Adoption Center, SF",
      scheduledAt: "2026-08-23T17:00:00.000Z",
      notes: "Bring his chicken-free kibble.",
    },
  ];

  return { users, orgs, dogs, events, applications, postings, tasks };
}

export const db: Store = g.__dogathon ?? (g.__dogathon = seed());

function nid(prefix: string) {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
}

function now() {
  return new Date().toISOString();
}

export function getUserById(id: string) {
  return db.users.find((user) => user.id === id) ?? null;
}

export function getDog(id: string) {
  return db.dogs.find((dog) => dog.id === id) ?? null;
}

function addEvent(input: Omit<TimelineEvent, "id" | "at"> & { at?: string }) {
  const event: TimelineEvent = {
    id: nid("evt"),
    at: input.at ?? now(),
    dogId: input.dogId,
    type: input.type,
    actorId: input.actorId,
    summary: input.summary,
    data: input.data,
  };
  db.events.push(event);
  return event;
}

export function listTimeline(dogId: string) {
  return db.events
    .filter((event) => event.dogId === dogId)
    .sort((a, b) => a.at.localeCompare(b.at));
}

export function createDog(
  input: {
    name: string;
    breed?: string;
    sex?: Dog["sex"];
    approxAge?: string;
    foundDate?: string | null;
    foundLocation?: string | null;
    status?: DogStatus;
    orgId: string;
    currentLocation?: string;
    medical?: Partial<MedicalRecord>;
  },
  actor: User,
) {
  const dog: Dog = {
    id: nid("dog"),
    name: input.name,
    breed: input.breed ?? "Unknown",
    sex: input.sex ?? "unknown",
    approxAge: input.approxAge ?? "unknown",
    foundDate: input.foundDate ?? null,
    foundLocation: input.foundLocation ?? null,
    intakeDate: now().slice(0, 10),
    status: input.status ?? "intake",
    orgId: input.orgId,
    currentLocation: input.currentLocation ?? "Intake kennel",
    medical: {
      conditions: input.medical?.conditions ?? [],
      medications: input.medical?.medications ?? [],
      vaccinated: input.medical?.vaccinated ?? false,
      spayNeuter: input.medical?.spayNeuter ?? null,
      lastVetVisit: input.medical?.lastVetVisit ?? null,
      notes: input.medical?.notes ?? "",
    },
  };
  db.dogs.push(dog);

  if (dog.foundDate) {
    addEvent({
      dogId: dog.id,
      type: "found",
      actorId: actor.id,
      summary: `Found${dog.foundLocation ? ` at ${dog.foundLocation}` : ""}.`,
      data: { foundDate: dog.foundDate, foundLocation: dog.foundLocation },
    });
  }
  addEvent({
    dogId: dog.id,
    type: "intake",
    actorId: actor.id,
    summary: `Intake recorded by ${actor.name}.`,
  });
  return dog;
}

export function updateDog(
  id: string,
  patch: Partial<Pick<Dog, "name" | "breed" | "sex" | "approxAge" | "status" | "currentLocation" | "orgId">>,
  actor: User,
) {
  const dog = getDog(id);
  if (!dog) return null;

  const previousStatus = dog.status;
  Object.assign(dog, patch);

  if (patch.status && patch.status !== previousStatus) {
    addEvent({
      dogId: dog.id,
      type: "status_change",
      actorId: actor.id,
      summary: `Status ${previousStatus} → ${dog.status}.`,
      data: { from: previousStatus, to: dog.status },
    });
  }
  if (patch.currentLocation) {
    addEvent({
      dogId: dog.id,
      type: "transfer",
      actorId: actor.id,
      summary: `Location set to ${dog.currentLocation}.`,
    });
  }
  return dog;
}

export function updateMedical(id: string, medical: Partial<MedicalRecord>, actor: User) {
  const dog = getDog(id);
  if (!dog) return null;
  dog.medical = { ...dog.medical, ...medical };
  addEvent({
    dogId: dog.id,
    type: "medical_update",
    actorId: actor.id,
    summary: "Medical record updated.",
    data: medical as Record<string, unknown>,
  });
  return dog.medical;
}

export function addTimelineNote(
  dogId: string,
  input: { type?: TimelineType; summary: string; data?: Record<string, unknown> },
  actor: User,
) {
  if (!getDog(dogId)) return null;
  return addEvent({
    dogId,
    type: input.type ?? "note",
    actorId: actor.id,
    summary: input.summary,
    data: input.data,
  });
}

export function createApplication(
  input: { dogId: string; type: ApplicationType; message?: string },
  actor: User,
) {
  const application: Application = {
    id: nid("app"),
    dogId: input.dogId,
    applicantId: actor.id,
    type: input.type,
    status: "pending",
    message: input.message ?? "",
    createdAt: now(),
  };
  db.applications.push(application);
  addEvent({
    dogId: input.dogId,
    type: "application",
    actorId: actor.id,
    summary: `${actor.name} applied to ${input.type}.`,
    data: { applicationId: application.id, type: input.type },
  });
  return application;
}

export function updateApplication(id: string, status: ApplicationStatus, actor: User) {
  const application = db.applications.find((item) => item.id === id);
  if (!application) return null;
  application.status = status;

  if (status === "approved") {
    const applicant = getUserById(application.applicantId);
    if (application.type === "adopt") {
      updateDog(application.dogId, { status: "pending_adoption" }, actor);
    }
    if (application.type === "foster") {
      updateDog(
        application.dogId,
        {
          status: "fostered",
          currentLocation: `Foster — ${applicant?.name ?? "unknown"}`,
        },
        actor,
      );
    }
  }
  return application;
}

export function createPosting(
  input: { dogId: string; title: string; body?: string; status?: PostingStatus; orgId: string },
  actor: User,
) {
  const posting: Posting = {
    id: nid("post"),
    dogId: input.dogId,
    orgId: input.orgId,
    title: input.title,
    body: input.body ?? "",
    status: input.status ?? "draft",
    createdAt: now(),
  };
  db.postings.push(posting);
  if (posting.status === "published") {
    addEvent({
      dogId: posting.dogId,
      type: "posted",
      actorId: actor.id,
      summary: `Published: ${posting.title}`,
    });
  }
  return posting;
}

export function updatePosting(
  id: string,
  patch: Partial<Pick<Posting, "title" | "body" | "status">>,
  actor: User,
) {
  const posting = db.postings.find((item) => item.id === id);
  if (!posting) return null;
  const wasPublished = posting.status === "published";
  Object.assign(posting, patch);
  if (!wasPublished && posting.status === "published") {
    addEvent({
      dogId: posting.dogId,
      type: "posted",
      actorId: actor.id,
      summary: `Published: ${posting.title}`,
    });
  }
  return posting;
}

export function createTask(
  input: {
    type: TaskType;
    title: string;
    dogId?: string | null;
    orgId: string;
    pickup?: string | null;
    dropoff?: string | null;
    scheduledAt?: string | null;
    notes?: string;
  },
) {
  const task: Task = {
    id: nid("task"),
    type: input.type,
    title: input.title,
    dogId: input.dogId ?? null,
    orgId: input.orgId,
    status: "open",
    assigneeId: null,
    pickup: input.pickup ?? null,
    dropoff: input.dropoff ?? null,
    scheduledAt: input.scheduledAt ?? null,
    notes: input.notes ?? "",
  };
  db.tasks.push(task);
  return task;
}

export function updateTask(id: string, patch: Partial<Pick<Task, "status" | "assigneeId" | "notes">>, actor: User) {
  const task = db.tasks.find((item) => item.id === id);
  if (!task) return null;
  Object.assign(task, patch);
  if (task.dogId && patch.status) {
    addEvent({
      dogId: task.dogId,
      type: "transport",
      actorId: actor.id,
      summary: `Task "${task.title}" is ${task.status}.`,
      data: { taskId: task.id, status: task.status },
    });
  }
  return task;
}
