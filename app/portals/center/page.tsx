import { CenterBoard } from "@/app/portals/center/board";
import { requirePortal } from "@/lib/require-portal";

export default async function CenterPage() {
  await requirePortal("center");
  return (
    <div className="grid gap-4">
      <p className="text-stone-600">
        Adoption desk: public postings and application review. Medical history
        stays on the dog record from the shelter.
      </p>
      <CenterBoard />
    </div>
  );
}
