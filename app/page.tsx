"use client"

import CoverParticles from "@/components/cover-particles";
import Introduction from "../components/introduction";
import TransitionPage from "../components/transition-page";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CoverParticles />
      <TransitionPage />
      <div className="relative z-10">
        <div className="flex min-h-[100vh] h-full bg-no-repeat bg-gradient-cover">
          <Introduction />
        </div>
      </div>
    </main>
  );
}