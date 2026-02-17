import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubSleuth - SaaS Subscription Tracker",
  description: "Automatically detect and track SaaS subscriptions from email receipts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-base text-text-primary font-mono">
        {children}
      </body>
    </html>
  );
}