import { api, json } from "@/lib/http";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/store";

export const GET = api(async () => {
  await requireUser();
  return json({ orgs: db.orgs });
});
