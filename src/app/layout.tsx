import type { Metadata } from "next";
import "@interfaces/web/styles/globals.css";

export const metadata: Metadata = {
  title: "TEST1",
  description: "A production-ready Next.js app built with Clean Architecture.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background antialiased">{children}</body>
    </html>
  );
}
