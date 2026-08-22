import { LoginButtons } from "@/app/components/login-buttons";
import { getSessionUser } from "@/lib/auth";
import { db } from "@/lib/store";
import { PORTAL_LABEL, PORTAL_PATH } from "@/lib/types";
import Link from "next/link";

export default async function Home() {
  const user = await getSessionUser();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <div>
        <p className="text-sm uppercase tracking-wide text-stone-500">Dogathon</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          One pipeline for every dog
        </h1>
        <p className="mt-3 text-stone-600">
          Found date, medical notes, foster moves, and adoption paperwork stay on
          the same record. Homes, shelters, adoption desks, and volunteers each
          see a different portal.
        </p>
      </div>

      {user ? (
        <p className="rounded-lg border border-stone-300 bg-white px-4 py-3">
          Signed in as {user.name} ({PORTAL_LABEL[user.role]}).{" "}
          <Link className="underline" href={PORTAL_PATH[user.role]}>
            Continue
          </Link>
        </p>
      ) : null}

      <section className="grid gap-3">
        <h2 className="font-medium">Demo sign-in</h2>
        <p className="text-sm text-stone-600">
          Front end is a stub. Pick a role to hit the APIs as that person.
        </p>
        <LoginButtons users={db.users} />
      </section>
    </main>
  );
}
