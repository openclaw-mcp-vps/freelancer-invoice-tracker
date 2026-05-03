import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Tracker — Track Unpaid Invoices with Automated Follow-Ups",
  description: "Monitor invoice payment status across clients and send automated professional follow-up emails for overdue payments. Built for freelancers, consultants, and small agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51297b2b-8783-4a32-91c2-a9dcb2f87e71"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
