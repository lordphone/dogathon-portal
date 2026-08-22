import { canReadDog, serializeDog } from "@/lib/access";
import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { getDog, updateDog } from "@/lib/store";
import type { Dog } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const GET = api(async (_request, context: Ctx) => {
  const user = await requireUser();
  const { id } = await context.params;
  const dog = getDog(id);
  if (!dog || !canReadDog(user, id)) throw new HttpError(404, "Dog not found");
  return json({ dog: serializeDog(user, dog) });
});

export const PATCH = api(async (request, context: Ctx) => {
  const user = await requireRole("shelter", "center");
  const { id } = await context.params;
  if (!getDog(id)) throw new HttpError(404, "Dog not found");

  const body = await readJson<
    Partial<Pick<Dog, "name" | "breed" | "sex" | "approxAge" | "status" | "currentLocation" | "orgId">>
  >(request);

  const dog = updateDog(id, body, user);
  return json({ dog });
});
