export interface Note {
  id: string;
  title: string;
  content: string;
  category: "Pribadi" | "Kuliah" | "Proyek";
  createdAt: string;
  image?: string;
}

export interface NoteFormData {
  title: string;
  content: string;
  category: "Pribadi" | "Kuliah" | "Proyek";
}