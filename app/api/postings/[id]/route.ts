import { requireRole } from "@/lib/auth";
import { api, HttpError, json, readJson } from "@/lib/http";
import { db, updatePosting } from "@/lib/store";
import type { Posting } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = api(async (request, context: Ctx) => {
  const user = await requireRole("center");
  const { id } = await context.params;
  if (!db.postings.some((posting) => posting.id === id)) {
    throw new HttpError(404, "Posting not found");
  }

  const body = await readJson<Partial<Pick<Posting, "title" | "body" | "status">>>(request);
  return json({ posting: updatePosting(id, body, user) });
});
