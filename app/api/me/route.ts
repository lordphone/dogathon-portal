import { api, json } from "@/lib/http";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/store";
import { PORTAL_PATH } from "@/lib/types";

export const GET = api(async () => {
  const user = await requireUser();
  const org = user.orgId ? db.orgs.find((item) => item.id === user.orgId) : null;
  return json({ user, org, portal: PORTAL_PATH[user.role] });
});
