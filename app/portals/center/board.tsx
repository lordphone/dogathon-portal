"use client";

import { sendJson, useApi } from "@/app/components/api";
import type { Application, Posting } from "@/lib/types";

export function CenterBoard() {
  const postings = useApi<{ postings: Posting[] }>("/api/postings");
  const apps = useApi<{ applications: Application[] }>("/api/applications");

  async function decide(id: string, status: "approved" | "rejected") {
    await sendJson(`/api/applications/${id}`, "PATCH", { status });
    apps.reload();
  }

  return (
    <div className="grid gap-6">
      <section className="grid gap-2">
        <h2 className="font-medium">Postings</h2>
        <ul className="grid gap-2">
          {postings.data?.postings.map((posting) => (
            <li key={posting.id} className="rounded-lg border border-stone-300 bg-white p-4">
              <div className="font-medium">{posting.title}</div>
              <div className="text-sm text-stone-600">
                {posting.status} · {posting.dogId}
              </div>
              <p className="mt-2 text-sm">{posting.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-2">
        <h2 className="font-medium">Applications</h2>
        <ul className="grid gap-2">
          {apps.data?.applications.map((application) => (
            <li key={application.id} className="rounded-lg border border-stone-300 bg-white p-4">
              <div className="font-medium">
                {application.type} · {application.status}
              </div>
              <div className="text-sm text-stone-600">
                {application.dogId} · {application.applicantId}
              </div>
              <p className="mt-2 text-sm">{application.message}</p>
              {application.status === "pending" ? (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="rounded border border-stone-400 px-3 py-1 text-sm"
                    onClick={() => decide(application.id, "approved")}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="rounded border border-stone-400 px-3 py-1 text-sm"
                    onClick={() => decide(application.id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
