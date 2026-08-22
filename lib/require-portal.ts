import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { PORTAL_PATH, type Role } from "@/lib/types";

export async function requirePortal(role: Role) {
  const user = await getSessionUser();
  if (!user) redirect("/");
  if (user.role !== role) redirect(PORTAL_PATH[user.role]);
  return user;
}
