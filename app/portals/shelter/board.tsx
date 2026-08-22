"use client";

import { useState } from "react";
import { sendJson, useApi } from "@/app/components/api";
import type { Dog, MedicalRecord, TimelineEvent } from "@/lib/types";

export function ShelterBoard() {
  const dogs = useApi<{ dogs: Dog[] }>("/api/dogs");
  const [selected, setSelected] = useState("dog_noodle");
  const timeline = useApi<{ events: TimelineEvent[] }>(`/api/dogs/${selected}/timeline`);
  const medical = useApi<{ medical: MedicalRecord }>(`/api/dogs/${selected}/medical`);
  const [name, setName] = useState("");
  const [foundLocation, setFoundLocation] = useState("");

  async function intake() {
    await sendJson("/api/dogs", "POST", {
      name,
      foundDate: new Date().toISOString().slice(0, 10),
      foundLocation,
    });
    setName("");
    setFoundLocation("");
    dogs.reload();
  }

  return (
    <div className="grid gap-6">
      <form
        className="grid gap-2 rounded-lg border border-stone-300 bg-white p-4"
        onSubmit={(event) => {
          event.preventDefault();
          intake();
        }}
      >
        <h2 className="font-medium">New intake</h2>
        <input
          className="rounded border border-stone-300 px-3 py-2"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <input
          className="rounded border border-stone-300 px-3 py-2"
          placeholder="Found location"
          value={foundLocation}
          onChange={(event) => setFoundLocation(event.target.value)}
        />
        <button type="submit" className="w-fit rounded border border-stone-400 px-3 py-1 text-sm">
          Record intake
        </button>
      </form>

      <section className="grid gap-2">
        <h2 className="font-medium">All dogs</h2>
        <ul className="grid gap-2">
          {dogs.data?.dogs.map((dog) => (
            <li key={dog.id}>
              <button
                type="button"
                onClick={() => setSelected(dog.id)}
                className={`w-full rounded-lg border px-4 py-3 text-left ${
                  selected === dog.id ? "border-stone-800 bg-white" : "border-stone-300 bg-white"
                }`}
              >
                <div className="font-medium">
                  {dog.name} · {dog.status}
                </div>
                <div className="text-sm text-stone-600">
                  found {dog.foundDate ?? "unknown"} · {dog.currentLocation}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-2">
        <h2 className="font-medium">Medical</h2>
        <pre className="overflow-auto rounded bg-stone-900 p-3 text-xs text-stone-100">
          {JSON.stringify(medical.data?.medical ?? medical.error, null, 2)}
        </pre>
      </section>

      <section className="grid gap-2">
        <h2 className="font-medium">Timeline</h2>
        <ul className="grid gap-2 text-sm">
          {timeline.data?.events.map((event) => (
            <li key={event.id} className="rounded border border-stone-200 bg-white px-3 py-2">
              <div className="text-stone-500">{event.at.slice(0, 10)}</div>
              {event.summary}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
