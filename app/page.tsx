import { Features } from "@/components/Features";
import HeroSection  from "@/components/HeroSection";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mb-40 space-y-30">
      <HeroSection />
      <Features />
      <div className="flex justify-center mt-8">
        <Link
          href="/dashboard"
          className="relative flex h-9 w-full max-w-xs items-center justify-center px-4 before:absolute before:inset-0 before:rounded-full before:bg-primary before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max"
        >
          <span className="relative font-semibold text-sm text-white">Accéder au dashboard</span>
        </Link>
      </div>
    </main>
  );
}



