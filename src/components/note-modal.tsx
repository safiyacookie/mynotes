"use client";

import { Note } from "@/types/note";
import { getCategoryColor, formatDate } from "@/lib/utils";
import { X, Calendar, Tag } from "lucide-react";

interface NoteModalProps {
  note: Note | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function NoteModal({ note, isOpen, onClose }: NoteModalProps) {
  if (!isOpen || !note) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(
                note.category
              )}`}
            >
              {note.category}
            </span>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <h2 className="text-xl font-bold text-gray-800 mb-4">{note.title}</h2>

          <div className="bg-surface rounded-lg p-4 mb-4">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {note.content}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formatDate(note.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag size={14} />
              <span>{note.category}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}