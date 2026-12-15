import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthFormSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "Create Account — MovieSearch",
};

export default function RegisterPage() {
  return (
    <div className="px-4 py-8 sm:px-6">
      <Suspense fallback={<AuthFormSkeleton />}>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  );
}
