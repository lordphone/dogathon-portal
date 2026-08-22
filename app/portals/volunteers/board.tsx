"use client";

import { sendJson, useApi } from "@/app/components/api";
import type { Task } from "@/lib/types";

export function VolunteerBoard() {
  const tasks = useApi<{ tasks: Task[] }>("/api/tasks");

  async function act(id: string, action: "claim" | "complete") {
    await sendJson(`/api/tasks/${id}`, "PATCH", { action });
    tasks.reload();
  }

  return (
    <ul className="grid gap-2">
      {tasks.loading ? <p>Loading…</p> : null}
      {tasks.error ? <p className="text-red-700">{tasks.error}</p> : null}
      {tasks.data?.tasks.map((task) => (
        <li key={task.id} className="rounded-lg border border-stone-300 bg-white p-4">
          <div className="font-medium">{task.title}</div>
          <div className="text-sm text-stone-600">
            {task.type} · {task.status}
            {task.pickup ? ` · ${task.pickup}` : ""}
            {task.dropoff ? ` → ${task.dropoff}` : ""}
          </div>
          {task.notes ? <p className="mt-2 text-sm">{task.notes}</p> : null}
          <div className="mt-3 flex gap-2">
            {task.status === "open" ? (
              <button
                type="button"
                className="rounded border border-stone-400 px-3 py-1 text-sm"
                onClick={() => act(task.id, "claim")}
              >
                Claim
              </button>
            ) : null}
            {task.status === "claimed" ? (
              <button
                type="button"
                className="rounded border border-stone-400 px-3 py-1 text-sm"
                onClick={() => act(task.id, "complete")}
              >
                Complete
              </button>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
