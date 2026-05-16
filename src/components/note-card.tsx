"use client";

import { Note } from "@/types/note";
import { getCategoryColor, formatDate } from "@/lib/utils";
import { Trash2, Calendar } from "lucide-react";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onClick: (note: Note) => void;
}

export default function NoteCard({ note, onDelete, onClick }: NoteCardProps) {
  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all cursor-pointer group"
      onClick={() => onClick(note)}
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(
            note.category
          )}`}
        >
          {note.category}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
          title="Hapus catatan"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <h3 className="font-bold text-gray-800 mb-2 line-clamp-1">{note.title}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{note.content}</p>

      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Calendar size={12} />
        <span>{formatDate(note.createdAt)}</span>
      </div>
    </div>
  );
}