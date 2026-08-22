import { canReadDog, filterTimeline } from "@/lib/access";
import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { addTimelineNote, listTimeline } from "@/lib/store";
import type { TimelineType } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const GET = api(async (_request, context: Ctx) => {
  const user = await requireUser();
  const { id } = await context.params;
  if (!canReadDog(user, id)) throw new HttpError(404, "Dog not found");
  return json({ events: filterTimeline(user, listTimeline(id)) });
});

export const POST = api(async (request, context: Ctx) => {
  const user = await requireRole("shelter", "center", "volunteer");
  const { id } = await context.params;
  if (!canReadDog(user, id)) throw new HttpError(404, "Dog not found");

  const body = await readJson<{ type?: TimelineType; summary?: string; data?: Record<string, unknown> }>(
    request,
  );
  if (!body.summary) throw new HttpError(400, "summary is required");

  const event = addTimelineNote(
    id,
    { type: body.type, summary: body.summary, data: body.data },
    user,
  );
  return json({ event }, 201);
});
