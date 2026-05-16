"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { NoteFormData } from "@/types/note";
import { generateId, getNotes, saveNotes } from "@/lib/utils";
import { Save, FileText, Tag, AlignLeft, Home, List, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function NewNotePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<NoteFormData>({
    title: "",
    content: "",
    category: "Pribadi",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof NoteFormData, string>>>({});
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const draft = localStorage.getItem("note_draft");
    if (draft) setFormData(JSON.parse(draft));
  }, []);

  useEffect(() => {
    localStorage.setItem("note_draft", JSON.stringify(formData));
  }, [formData]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof NoteFormData, string>> = {};
    if (!formData.title.trim()) newErrors.title = "Judul wajib diisi";
    else if (formData.title.length < 3) newErrors.title = "Minimal 3 karakter";
    if (!formData.content.trim()) newErrors.content = "Isi wajib diisi";
    else if (formData.content.length < 10) newErrors.content = "Minimal 10 karakter";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newNote = {
      id: generateId(),
      ...formData,
      createdAt: new Date().toISOString(),
    };

    const existing = getNotes();
    saveNotes([newNote, ...existing]);
    
    localStorage.removeItem("note_draft");
    setShowToast(true);
    
    // Redirect ke list setelah 1.5 detik
    setTimeout(() => {
      window.location.href = "/catatan"; // Full reload untuk data fresh
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <Save size={18} />
          <span>Berhasil disimpan!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-3 sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <FileText size={24} />
          <span>MyNotes</span>
        </Link>
      </div>

      {/* Form */}
      <div className="px-4 py-4 max-w-2xl mx-auto">
        <nav className="text-sm text-gray-500 mb-4">
          <span className="hover:text-primary cursor-pointer" onClick={() => router.push("/")}>Dashboard</span>
          <span className="mx-2">›</span>
          <span className="text-gray-800 font-medium">Buat Catatan Baru</span>
        </nav>

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Tulis Ide Anda</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <FileText size={16} />
              Judul Catatan
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Masukkan judul..."
              className={`w-full px-4 py-3 rounded-xl border bg-surface focus:outline-none focus:ring-2 transition-all ${
                errors.title ? "border-red-400" : "border-gray-200 focus:ring-primary/20"
              }`}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Tag size={16} />
              Kategori
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as NoteFormData["category"] })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="Pribadi">Pribadi</option>
              <option value="Kuliah">Kuliah</option>
              <option value="Proyek">Proyek</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <AlignLeft size={16} />
              Isi Catatan
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Mulai mengetik..."
              rows={6}
              className={`w-full px-4 py-3 rounded-xl border bg-surface focus:outline-none focus:ring-2 transition-all resize-none ${
                errors.content ? "border-red-400" : "border-gray-200 focus:ring-primary/20"
              }`}
            />
            {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
            <p className="text-xs text-gray-400 mt-1 text-right">{formData.content.length} karakter</p>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold py-3 rounded-full transition-all"
          >
            <Save size={18} />
            Simpan Catatan
          </button>
        </form>

        {/* Tips */}
        <div className="mt-6 bg-primary-light rounded-xl p-4">
          <h3 className="flex items-center gap-2 font-semibold text-primary mb-2">
            <span>💡</span> Tips Menulis
          </h3>
          <ul className="space-y-1 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-primary">✓</span> Gunakan poin-poin untuk struktur</li>
            <li className="flex items-start gap-2"><span className="text-primary">✓</span> Cantumkan sumber referensi</li>
            <li className="flex items-start gap-2"><span className="text-primary">✓</span> Pisahkan dengan kategori</li>
          </ul>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex items-center justify-around py-2">
          <Link href="/" className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
            <Home size={20} />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/catatan" className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
            <List size={20} />
            <span className="text-xs">List</span>
          </Link>
          <Link href="/catatan/baru" className="flex flex-col items-center gap-1 px-4 py-2 text-primary">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-6 shadow-lg">
              <PlusCircle size={20} className="text-white" />
            </div>
            <span className="text-xs font-medium">New Note</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}