"use client";

import { useState, useEffect } from "react";
import { Note } from "@/types/note";
import { getNotes } from "@/lib/utils";
import NoteCard from "./note-card";
import NoteModal from "./note-modal";
import { Search, FileText } from "lucide-react";

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadedNotes = getNotes();
    if (loadedNotes.length === 0) {
      const mockNotes: Note[] = [
        {
          id: "mock-1",
          title: "Rangkuman Materi Basis Data",
          content: "Normalisasi database penting untuk menghindari redundansi data. 1NF: atomic values, 2NF: no partial dependency, 3NF: no transitive dependency.",
          category: "Kuliah",
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: "mock-2",
          title: "Ide Marketplace Preloved",
          content: "Buat aplikasi jual beli barang bekas khusus untuk mahasiswa. Fitur: upload foto, chat seller, review system, dan integrasi maps.",
          category: "Proyek",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: "mock-3",
          title: "Jadwal Minggu Ini",
          content: "Senin: Meeting PKL jam 10. Rabu: Presentasi jurnal. Jumat: Ujian tengah semester Pemrograman Web.",
          category: "Pribadi",
          createdAt: new Date().toISOString(),
        },
      ];
      setNotes(mockNotes);
    } else {
      setNotes(loadedNotes);
    }
  }, []);

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (window.confirm("Yakin ingin menghapus catatan ini?")) {
      const updated = notes.filter((n) => n.id !== id);
      setNotes(updated);
      localStorage.setItem("mynotes", JSON.stringify(updated));
    }
  };

  const handleCardClick = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Daftar Catatan</h1>

      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari catatan..."
          className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <FileText size={16} />
        <span>{filteredNotes.length} catatan ditemukan</span>
      </div>

      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={handleDelete} onClick={handleCardClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText size={32} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {searchQuery ? "Tidak ada hasil" : "Belum ada catatan"}
          </h3>
          <p className="text-sm text-gray-500">
            {searchQuery ? "Coba kata kunci lain" : "Mulai buat catatan pertamamu!"}
          </p>
        </div>
      )}

      <NoteModal note={selectedNote} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}