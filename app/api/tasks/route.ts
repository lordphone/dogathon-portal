import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { createTask, db } from "@/lib/store";
import type { TaskStatus, TaskType } from "@/lib/types";

export const GET = api(async (request) => {
  const user = await requireUser();
  const url = new URL(request.url);
  const status = url.searchParams.get("status") as TaskStatus | null;

  let tasks = db.tasks;
  if (user.role === "volunteer") {
    tasks = tasks.filter((task) => task.status === "open" || task.assigneeId === user.id);
  } else if (user.role !== "shelter" && user.role !== "center") {
    throw new HttpError(403, "This action is not available in your portal");
  }

  if (status) tasks = tasks.filter((task) => task.status === status);
  return json({ tasks });
});

export const POST = api(async (request) => {
  const user = await requireRole("shelter", "center");
  const body = await readJson<{
    type?: TaskType;
    title?: string;
    dogId?: string | null;
    orgId?: string;
    pickup?: string | null;
    dropoff?: string | null;
    scheduledAt?: string | null;
    notes?: string;
  }>(request);

  if (!body.title) throw new HttpError(400, "title is required");
  const orgId = body.orgId ?? user.orgId;
  if (!orgId) throw new HttpError(400, "orgId is required");

  const task = createTask({
    type: body.type ?? "other",
    title: body.title,
    dogId: body.dogId,
    orgId,
    pickup: body.pickup,
    dropoff: body.dropoff,
    scheduledAt: body.scheduledAt,
    notes: body.notes,
  });
  return json({ task }, 201);
});
