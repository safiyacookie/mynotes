import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyNotes - Catatan Harian Digital",
  description: "Simpan catatan harian dengan mudah dan cepat",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}