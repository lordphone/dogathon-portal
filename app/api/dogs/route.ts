import { serializeDog, visibleDogs } from "@/lib/access";
import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { createDog } from "@/lib/store";
import type { Dog, DogStatus, MedicalRecord } from "@/lib/types";

export const GET = api(async (request) => {
  const user = await requireUser();
  const url = new URL(request.url);
  const status = url.searchParams.get("status") as DogStatus | null;

  let dogs = visibleDogs(user);
  if (status) dogs = dogs.filter((dog) => dog.status === status);

  return json({ dogs: dogs.map((dog) => serializeDog(user, dog)) });
});

export const POST = api(async (request) => {
  const user = await requireRole("shelter");
  const body = await readJson<{
    name?: string;
    breed?: string;
    sex?: Dog["sex"];
    approxAge?: string;
    foundDate?: string | null;
    foundLocation?: string | null;
    status?: DogStatus;
    orgId?: string;
    currentLocation?: string;
    medical?: Partial<MedicalRecord>;
  }>(request);

  if (!body.name) throw new HttpError(400, "name is required");
  const orgId = body.orgId ?? user.orgId;
  if (!orgId) throw new HttpError(400, "orgId is required");

  const dog = createDog({ ...body, name: body.name, orgId }, user);
  return json({ dog }, 201);
});
