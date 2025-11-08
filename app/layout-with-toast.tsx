import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ToastProvider } from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: "ResuMate - Perfecting Every Resume",
  description: "Build your resume and ace your interviews",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <ToastProvider />
      </body>
    </html>
  );
}

