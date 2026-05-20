"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Note } from "@/types/note";
import { getCategoryColor, formatDate } from "@/lib/utils";
import { Search, Trash2, Calendar, Home, PlusCircle, List, FileText } from "lucide-react";
import Image from "next/image";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Load data dari API PostgreSQL
  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  }

  // Filter berdasarkan search
  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Hapus catatan
  async function handleDelete(id: string) {
    if (!confirm("Hapus catatan ini?")) return;

    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (res.ok) {
        setNotes((prev) => prev.filter((n) => n.id !== id));
      }
    } catch (error) {
      alert("Gagal menghapus catatan");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <FileText size={24} className="text-primary" />
          <span className="font-bold text-xl text-primary">MyNotes</span>
        </div>
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-sm">👤</span>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul catatan..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Notes List */}
      <div className="px-4 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <FileText size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Belum ada catatan</p>
            <Link href="/catatan/baru" className="text-primary text-sm mt-2 inline-block">
              Buat catatan pertama
            </Link>
          </div>
        ) : (
          filtered.map((note) => (
            <div key={note.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(note.category)}`}>
                  {note.category}
                </span>
                <button onClick={() => handleDelete(note.id)} className="text-gray-400 hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>

              <h3 className="font-bold text-gray-800 mb-2">{note.title}</h3>
              <p className="text-sm text-gray-500 mb-3 line-clamp-3">{note.content}</p>

              {note.image && (
                <div className="rounded-xl overflow-hidden mb-3">
                  <Image src={note.image} alt={note.title} width={400} height={200} className="w-full h-40 object-cover" />
                </div>
              )}

              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar size={12} />
                <span>{formatDate(note.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 bg-gray-100 py-8 text-center">
        <p className="font-bold text-gray-700 mb-1">MyNotes</p>
        <p className="text-sm text-gray-500 mb-4">© 2024 MyNotes - Academic Clarity</p>
        <div className="flex justify-center gap-6 text-sm text-gray-600">
          <Link href="#" className="hover:text-primary">Documentation</Link>
          <Link href="#" className="hover:text-primary">Support</Link>
        </div>
      </footer>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex items-center justify-around py-2">
          <Link href="/" className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
            <Home size={20} />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/catatan" className="flex flex-col items-center gap-1 px-4 py-2 text-primary">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-6 shadow-lg">
              <List size={20} className="text-white" />
            </div>
            <span className="text-xs font-medium">List</span>
          </Link>
          <Link href="/catatan/baru" className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
            <PlusCircle size={20} />
            <span className="text-xs">New Note</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}