export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Pribadi: "bg-blue-100 text-blue-700",
    Kuliah: "bg-green-100 text-green-700",
    Proyek: "bg-purple-100 text-purple-700",
  };
  return colors[category] || "bg-gray-100 text-gray-700";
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