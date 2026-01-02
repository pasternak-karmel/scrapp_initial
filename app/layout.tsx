import "@/styles/tailwind.css";
import { Urbanist } from "next/font/google";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";

export const metadata = {
  title: "MapScrap",
  description: "Ouutil de collecte de prospects",
};

const urbanist = Urbanist({
  preload: true,
  display: "swap",
  subsets: ["latin"],
  fallback: ["sans-serif"],
});

export default async function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en">
      <body className={`bg-white dark:bg-gray-900 ${urbanist.className}`}> 
        <SessionProviderWrapper>
          {children}
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
