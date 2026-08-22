"use client";

import { sendJson, useApi } from "@/app/components/api";
import type { Application, Dog } from "@/lib/types";

export function SeekerBoard({ defaultType }: { defaultType: Application["type"] }) {
  const dogs = useApi<{ dogs: Dog[] }>("/api/dogs");
  const apps = useApi<{ applications: Application[] }>("/api/applications");

  async function apply(dogId: string) {
    await sendJson("/api/applications", "POST", {
      dogId,
      type: defaultType,
      message: "Demo application from the stub UI.",
    });
    apps.reload();
  }

  return (
    <div className="grid gap-6">
      <section className="grid gap-2">
        <h2 className="font-medium">Listed dogs</h2>
        {dogs.loading ? <p>Loading…</p> : null}
        {dogs.error ? <p className="text-red-700">{dogs.error}</p> : null}
        <ul className="grid gap-2">
          {dogs.data?.dogs.map((dog) => (
            <li key={dog.id} className="rounded-lg border border-stone-300 bg-white p-4">
              <div className="font-medium">
                {dog.name} · {dog.breed}
              </div>
              <div className="text-sm text-stone-600">
                {dog.approxAge} · {dog.status}
                {dog.foundDate ? ` · found ${dog.foundDate}` : ""}
              </div>
              <button
                type="button"
                className="mt-3 rounded border border-stone-400 px-3 py-1 text-sm"
                onClick={() => apply(dog.id)}
              >
                Apply to {defaultType}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-2">
        <h2 className="font-medium">Your applications</h2>
        <ul className="grid gap-2 text-sm">
          {apps.data?.applications.map((application) => (
            <li key={application.id} className="rounded border border-stone-200 bg-white px-3 py-2">
              {application.type} {application.dogId} — {application.status}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
