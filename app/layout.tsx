import { Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter_Tight({ subsets: ["latin"] });

export const metadata = {
  title: "Web Scraper",
  description: "Web scraper.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={cn(
          "flex min-h-svh flex-col pt-12 antialiased",
          inter.className
        )}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
