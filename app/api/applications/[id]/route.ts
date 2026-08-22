import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { db, updateApplication } from "@/lib/store";
import type { ApplicationStatus } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = api(async (request, context: Ctx) => {
  const { id } = await context.params;
  const application = db.applications.find((item) => item.id === id);
  if (!application) throw new HttpError(404, "Application not found");

  const body = await readJson<{ status?: ApplicationStatus }>(request);
  if (!body.status) throw new HttpError(400, "status is required");

  if (body.status === "withdrawn") {
    const user = await requireUser();
    if (user.id !== application.applicantId) {
      throw new HttpError(403, "Only the applicant can withdraw");
    }
    return json({ application: updateApplication(id, "withdrawn", user) });
  }

  const user = await requireRole("center", "shelter");
  if (body.status !== "approved" && body.status !== "rejected") {
    throw new HttpError(400, "Staff can set approved or rejected");
  }
  return json({ application: updateApplication(id, body.status, user) });
});
