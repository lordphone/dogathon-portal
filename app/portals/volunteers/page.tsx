import { VolunteerBoard } from "@/app/portals/volunteers/board";
import { requirePortal } from "@/lib/require-portal";

export default async function VolunteersPage() {
  await requirePortal("volunteer");
  return (
    <div className="grid gap-4">
      <p className="text-stone-600">
        Open transport and clinic shifts. Claiming a task writes onto the dog
        timeline so the move is not lost in a group chat.
      </p>
      <VolunteerBoard />
    </div>
  );
}
