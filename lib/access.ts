import { db, getDog } from "@/lib/store";
import type { Dog, TimelineEvent, TimelineType, User } from "@/lib/types";

const PUBLIC_TIMELINE: TimelineType[] = [
  "found",
  "intake",
  "posted",
  "status_change",
  "foster_placed",
  "adopted",
];

export function publicMedical(dog: Dog) {
  return {
    conditions: dog.medical.conditions,
    vaccinated: dog.medical.vaccinated,
    spayNeuter: dog.medical.spayNeuter,
  };
}

export function serializeDog(user: User, dog: Dog) {
  if (user.role === "seeker") {
    return {
      id: dog.id,
      name: dog.name,
      breed: dog.breed,
      sex: dog.sex,
      approxAge: dog.approxAge,
      status: dog.status,
      foundDate: dog.foundDate,
      medical: publicMedical(dog),
    };
  }

  if (user.role === "volunteer") {
    return {
      id: dog.id,
      name: dog.name,
      breed: dog.breed,
      sex: dog.sex,
      approxAge: dog.approxAge,
      status: dog.status,
      currentLocation: dog.currentLocation,
      medical: publicMedical(dog),
    };
  }

  return dog;
}

export function visibleDogs(user: User): Dog[] {
  if (user.role === "seeker") {
    const published = new Set(
      db.postings.filter((posting) => posting.status === "published").map((posting) => posting.dogId),
    );
    return db.dogs.filter(
      (dog) =>
        published.has(dog.id) &&
        (dog.status === "available" || dog.status === "fostered" || dog.status === "pending_adoption"),
    );
  }

  if (user.role === "volunteer") {
    const assigned = new Set(
      db.tasks
        .filter((task) => task.assigneeId === user.id || task.status === "open")
        .map((task) => task.dogId)
        .filter((id): id is string => Boolean(id)),
    );
    return db.dogs.filter((dog) => assigned.has(dog.id) || dog.status === "in_transport");
  }

  return db.dogs;
}

export function canReadDog(user: User, dogId: string) {
  const dog = getDog(dogId);
  if (!dog) return false;
  if (user.role === "shelter" || user.role === "center") return true;
  return visibleDogs(user).some((item) => item.id === dogId);
}

export function filterTimeline(user: User, events: TimelineEvent[]) {
  if (user.role === "shelter" || user.role === "center") return events;
  return events.filter((event) => PUBLIC_TIMELINE.includes(event.type));
}

export function seekerApplicationType(user: User) {
  if (user.seekerKind === "foster") return "foster" as const;
  if (user.seekerKind === "sitter") return "sit" as const;
  return "adopt" as const;
}
