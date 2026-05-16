"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { NoteFormData } from "@/types/note";
import { generateId, getNotes, saveNotes } from "@/lib/utils";
import { Save, FileText, Tag, AlignLeft } from "lucide-react";

export default function NoteForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<NoteFormData>({
    title: "",
    content: "",
    category: "Pribadi",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof NoteFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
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

    if (!formData.title.trim()) {
      newErrors.title = "Judul catatan wajib diisi";
    } else if (formData.title.length < 3) {
      newErrors.title = "Judul minimal 3 karakter";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Isi catatan wajib diisi";
    } else if (formData.content.length < 10) {
      newErrors.content = "Isi catatan minimal 10 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newNote = {
        id: generateId(),
        ...formData,
        createdAt: new Date().toISOString(),
      };

      const existingNotes = getNotes();
      saveNotes([newNote, ...existingNotes]);

      localStorage.removeItem("note_draft");

      setIsSubmitting(false);
      setShowToast(true);

      setTimeout(() => {
        router.push("/catatan");
      }, 1500);
    }, 500);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <Save size={18} />
          <span className="font-medium">Catatan berhasil disimpan!</span>
        </div>
      )}

      <nav className="text-sm text-gray-500 mb-6">
        <span className="hover:text-primary cursor-pointer" onClick={() => router.push("/")}>
          Dashboard
        </span>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-medium">Buat Catatan Baru</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-800 mb-8">Tulis Ide Anda</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <FileText size={16} />
            Judul Catatan
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Masukkan judul yang deskriptif..."
            className={`w-full px-4 py-3 rounded-lg border bg-surface focus:outline-none focus:ring-2 transition-all ${
              errors.title
                ? "border-red-400 focus:ring-red-200"
                : "border-gray-200 focus:ring-primary/20 focus:border-primary"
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
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value as NoteFormData["category"] })
            }
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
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
            placeholder="Mulai mengetik catatan akademik atau pemikiran pribadi Anda di sini..."
            rows={8}
            className={`w-full px-4 py-3 rounded-lg border bg-surface focus:outline-none focus:ring-2 transition-all resize-none ${
              errors.content
                ? "border-red-400 focus:ring-red-200"
                : "border-gray-200 focus:ring-primary/20 focus:border-primary"
            }`}
          />
          {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
          <p className="text-xs text-gray-400 mt-1 text-right">{formData.content.length} karakter</p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold px-8 py-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={18} />
          {isSubmitting ? "Menyimpan..." : "Simpan Catatan"}
        </button>
      </form>

      <div className="mt-8 bg-primary-light rounded-xl p-5">
        <h3 className="flex items-center gap-2 font-semibold text-primary mb-3">
          <span className="text-lg">💡</span> Tips Menulis
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            Gunakan poin-poin untuk struktur kuliah yang lebih jelas
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            Cantumkan tanggal dan sumber untuk referensi akademik
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">✓</span>
            Pisahkan catatan pribadi dan akademik dengan kategori
          </li>
        </ul>
      </div>
    </div>
  );
}