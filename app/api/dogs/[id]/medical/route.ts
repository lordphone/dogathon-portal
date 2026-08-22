import { requireRole } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { getDog, updateMedical } from "@/lib/store";
import type { MedicalRecord } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const GET = api(async (_request, context: Ctx) => {
  await requireRole("shelter", "center");
  const { id } = await context.params;
  const dog = getDog(id);
  if (!dog) throw new HttpError(404, "Dog not found");
  return json({ medical: dog.medical });
});

export const PATCH = api(async (request, context: Ctx) => {
  const user = await requireRole("shelter");
  const { id } = await context.params;
  if (!getDog(id)) throw new HttpError(404, "Dog not found");

  const body = await readJson<Partial<MedicalRecord>>(request);
  const medical = updateMedical(id, body, user);
  return json({ medical });
});
