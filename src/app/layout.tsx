import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Felon's Melon — Build Your Proof",
  description:
    "Every landlord and employer gets a printout of your past. Here is how you shut them up with yours.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
