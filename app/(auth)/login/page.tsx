import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthFormSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "Log In — MovieSearch",
};

export default function LoginPage() {
  return (
    <div className="px-4 py-8 sm:px-6">
      <Suspense fallback={<AuthFormSkeleton />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
