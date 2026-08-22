import { requireRole, requireUser } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { createPosting, db, getDog } from "@/lib/store";
import type { PostingStatus } from "@/lib/types";

export const GET = api(async (request) => {
  const user = await requireUser();
  const url = new URL(request.url);
  const status = url.searchParams.get("status") as PostingStatus | null;

  let postings = db.postings;
  if (user.role === "seeker" || user.role === "volunteer") {
    postings = postings.filter((posting) => posting.status === "published");
  } else if (user.role !== "center" && user.role !== "shelter") {
    throw new HttpError(403, "This action is not available in your portal");
  }

  if (status) postings = postings.filter((posting) => posting.status === status);
  return json({ postings });
});

export const POST = api(async (request) => {
  const user = await requireRole("center");
  const body = await readJson<{
    dogId?: string;
    title?: string;
    body?: string;
    status?: PostingStatus;
    orgId?: string;
  }>(request);

  if (!body.dogId) throw new HttpError(400, "dogId is required");
  if (!body.title) throw new HttpError(400, "title is required");
  if (!getDog(body.dogId)) throw new HttpError(404, "Dog not found");

  const orgId = body.orgId ?? user.orgId;
  if (!orgId) throw new HttpError(400, "orgId is required");

  const posting = createPosting(
    { dogId: body.dogId, title: body.title, body: body.body, status: body.status, orgId },
    user,
  );
  return json({ posting }, 201);
});
