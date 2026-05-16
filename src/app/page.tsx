"use client";

import Link from "next/link";
import { PenLine, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center mx-auto mb-6">
        <PenLine size={32} className="text-primary" />
      </div>
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Catat Ide & Kegiatanmu
      </h1>
      <p className="text-lg text-gray-500 mb-8">
        Simpan catatan harian dengan mudah dan cepat
      </p>
      
      {/* Link ke Form */}
      <Link
        href="/catatan/baru"
        className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold px-8 py-3 rounded-full transition-all mb-4"
      >
        Buat Catatan
        <ArrowRight size={18} />
      </Link>

      {/* Link ke List */}
      <div className="mt-4">
        <Link
          href="/catatan"
          className="text-primary hover:text-primary-hover font-medium"
        >
          Lihat Daftar Catatan →
        </Link>
      </div>
    </div>
  );
}