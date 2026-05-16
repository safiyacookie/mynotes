export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getNotes(): import("@/types/note").Note[] {
  if (typeof window === "undefined") return [];
  const notes = localStorage.getItem("mynotes");
  return notes ? JSON.parse(notes) : [];
}

export function saveNotes(notes: import("@/types/note").Note[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("mynotes", JSON.stringify(notes));
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Pribadi: "bg-purple-100 text-purple-700",
    Kuliah: "bg-green-100 text-green-700",
    Proyek: "bg-yellow-100 text-yellow-700",
  };
  return colors[category] || "bg-gray-100 text-gray-700";
}