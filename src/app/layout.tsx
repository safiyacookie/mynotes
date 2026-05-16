import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "MyNotes - Catatan Harian Digital",
  description: "Aplikasi catatan harian sederhana untuk mahasiswa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-surface min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8 pb-24 md:pb-8">
          {children}
        </main>
        <div className="hidden md:block">
          <Footer />
        </div>
      </body>
    </html>
  );
}