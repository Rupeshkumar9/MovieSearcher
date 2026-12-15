import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { UserProvider } from "@/components/providers/UserProvider";
import { SessionSync } from "@/components/providers/SessionSync";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoginPromptModal } from "@/components/auth/LoginPromptModal";
import { getCurrentUser } from "@/services/user.service";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MovieSearch — Find Your Next Favorite Movie",
  description:
    "Search millions of movies, explore trailers, cast, ratings, reviews, and manage your personal favorites and watchlist.",
};

async function SessionHydrator() {
  const user = await getCurrentUser();
  return <SessionSync initialUser={user} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <UserProvider>
            <Suspense fallback={null}>
              <SessionHydrator />
            </Suspense>
            <Suspense
              fallback={
                <div className="h-16 border-b border-border-subtle bg-background/85" />
              }
            >
              <Navbar />
            </Suspense>
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <LoginPromptModal />
            </Suspense>
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
