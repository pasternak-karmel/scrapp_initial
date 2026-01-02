import "@/styles/tailwind.css";
import { Urbanist } from "next/font/google";
import { AppHeader } from "@/components/AppHeader";

const urbanist = Urbanist({
  preload: true,
  display: "swap",
  subsets: ["latin"],
  fallback: ["sans-serif"],
});

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`bg-white dark:bg-gray-900 ${urbanist.className}`}> 
        <AppHeader />
        <main className="mb-40 space-y-40">{children}</main>
      </body>
    </html>
  );
}
