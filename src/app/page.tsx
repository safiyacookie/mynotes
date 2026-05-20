import Link from "next/link";
import { PenLine, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <PenLine size={32} className="text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Catat Ide & Kegiatanmu
        </h1>
        <p className="text-lg text-gray-500 mb-8">
          Simpan catatan harian dengan mudah dan cepat
        </p>
        
        <Link
          href="/catatan/baru"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all mb-4"
        >
          Buat Catatan
          <ArrowRight size={18} />
        </Link>

        <div className="mt-4">
          <Link
            href="/catatan"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Lihat Daftar Catatan →
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center">
          <p className="text-sm text-gray-400">
            © 2026 MyNotes - Dibuat dengan Next.js & PostgreSQL
          </p>
        </footer>
      </div>
    </div>
  );
}