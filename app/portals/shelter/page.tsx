import { ShelterBoard } from "@/app/portals/shelter/board";
import { requirePortal } from "@/lib/require-portal";

export default async function ShelterPage() {
  await requirePortal("shelter");
  return (
    <div className="grid gap-4">
      <p className="text-stone-600">
        Intake, medical holds, and the dog timeline live here so found dates and
        conditions are not lost when a dog moves.
      </p>
      <ShelterBoard />
    </div>
  );
}
