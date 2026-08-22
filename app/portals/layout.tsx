import { LogoutButton } from "@/app/components/logout-button";
import { getSessionUser } from "@/lib/auth";
import { PORTAL_LABEL } from "@/lib/types";
import Link from "next/link";

export default async function PortalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <header className="flex items-baseline justify-between gap-4">
        <div>
          <Link href="/" className="text-sm text-stone-500">
            Dogathon
          </Link>
          <h1 className="text-xl font-semibold">
            {user ? PORTAL_LABEL[user.role] : "Portal"}
          </h1>
          {user ? (
            <p className="text-sm text-stone-600">
              {user.name}
              {user.seekerKind ? ` · ${user.seekerKind}` : ""}
            </p>
          ) : null}
        </div>
        <LogoutButton />
      </header>
      {children}
    </div>
  );
}
