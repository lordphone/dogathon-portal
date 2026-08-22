import { seekerApplicationType } from "@/lib/access";
import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { createApplication, db, getDog } from "@/lib/store";
import type { ApplicationType } from "@/lib/types";

export const GET = api(async (request) => {
  const user = await requireUser();
  const url = new URL(request.url);
  const dogId = url.searchParams.get("dogId");

  let applications = db.applications;

  if (user.role === "seeker") {
    applications = applications.filter((item) => item.applicantId === user.id);
  } else if (user.role === "shelter") {
    const orgDogs = new Set(db.dogs.filter((dog) => dog.orgId === user.orgId).map((dog) => dog.id));
    applications = applications.filter((item) => orgDogs.has(item.dogId));
  } else if (user.role !== "center") {
    throw new HttpError(403, "This action is not available in your portal");
  }

  if (dogId) applications = applications.filter((item) => item.dogId === dogId);
  return json({ applications });
});

export const POST = api(async (request) => {
  const user = await requireRole("seeker");
  const body = await readJson<{ dogId?: string; type?: ApplicationType; message?: string }>(request);
  if (!body.dogId) throw new HttpError(400, "dogId is required");
  if (!getDog(body.dogId)) throw new HttpError(404, "Dog not found");

  const application = createApplication(
    {
      dogId: body.dogId,
      type: body.type ?? seekerApplicationType(user),
      message: body.message,
    },
    user,
  );
  return json({ application }, 201);
});
