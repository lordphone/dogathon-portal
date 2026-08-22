"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { sendJson } from "@/app/components/api";
import { PORTAL_LABEL, type User } from "@/lib/types";

export function LoginButtons({ users }: { users: User[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function login(userId: string) {
    setError(null);
    try {
      const data = (await sendJson("/api/auth/login", "POST", { userId })) as {
        portal: string;
      };
      router.push(data.portal);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {users.map((user) => (
        <button
          key={user.id}
          type="button"
          onClick={() => login(user.id)}
          className="rounded-lg border border-stone-300 bg-white px-4 py-3 text-left hover:border-stone-500"
        >
          <div className="font-medium">{user.name}</div>
          <div className="text-sm text-stone-600">
            {PORTAL_LABEL[user.role]}
            {user.seekerKind ? ` · ${user.seekerKind}` : ""}
          </div>
        </button>
      ))}
      {error ? <p className="text-sm text-red-700 sm:col-span-2">{error}</p> : null}
    </div>
  );
}
