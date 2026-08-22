import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { db, updateTask } from "@/lib/store";
import type { TaskStatus } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = api(async (request, context: Ctx) => {
  const { id } = await context.params;
  const task = db.tasks.find((item) => item.id === id);
  if (!task) throw new HttpError(404, "Task not found");

  const body = await readJson<{ action?: "claim" | "complete"; status?: TaskStatus; notes?: string }>(
    request,
  );

  if (body.action === "claim") {
    const user = await requireRole("volunteer");
    if (task.status !== "open") throw new HttpError(409, "Task is not open");
    return json({ task: updateTask(id, { status: "claimed", assigneeId: user.id }, user) });
  }

  if (body.action === "complete") {
    const user = await requireUser();
    const isAssignee = task.assigneeId === user.id;
    const isStaff = user.role === "shelter" || user.role === "center";
    if (!isAssignee && !isStaff) throw new HttpError(403, "Only the assignee or staff can complete");
    return json({ task: updateTask(id, { status: "done" }, user) });
  }

  const user = await requireRole("shelter", "center");
  return json({
    task: updateTask(id, { status: body.status, notes: body.notes }, user),
  });
});
