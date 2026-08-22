import { api, HttpError, json, readJson } from "@/lib/http";
import { setSession } from "@/lib/auth";
import { getUserById } from "@/lib/store";
import { PORTAL_PATH } from "@/lib/types";

export const POST = api(async (request) => {
  const body = await readJson<{ userId?: string }>(request);
  if (!body.userId) throw new HttpError(400, "userId is required");

  const user = getUserById(body.userId);
  if (!user) throw new HttpError(404, "Unknown demo user");

  await setSession(user.id);
  return json({ user, portal: PORTAL_PATH[user.role] });
});
