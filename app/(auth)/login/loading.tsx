import { AuthFormSkeleton } from "@/components/ui/Skeletons";

export default function Loading() {
  return (
    <div className="px-4 py-8 sm:px-6">
      <AuthFormSkeleton />
    </div>
  );
}
