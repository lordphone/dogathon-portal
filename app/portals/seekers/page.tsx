import { SeekerBoard } from "@/app/portals/seekers/board";
import { requirePortal } from "@/lib/require-portal";

export default async function SeekersPage() {
  const user = await requirePortal("seeker");
  return (
    <div className="grid gap-4">
      <p className="text-stone-600">
        Browse dogs that are publicly listed. Apply to adopt, foster, or sit —
        your kind is {user.seekerKind ?? "adopter"}.
      </p>
      <SeekerBoard defaultType={user.seekerKind === "foster" ? "foster" : user.seekerKind === "sitter" ? "sit" : "adopt"} />
    </div>
  );
}
