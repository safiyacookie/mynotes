import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET semua catatan
export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(notes);
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data" },
      { status: 500 }
    );
  }
}

// POST catatan baru
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content, category } = body;

    // Validasi
    if (!title?.trim()) {
      return NextResponse.json(
        { error: "Judul wajib diisi" },
        { status: 400 }
      );
    }
    if (title.trim().length < 3) {
      return NextResponse.json(
        { error: "Judul minimal 3 karakter" },
        { status: 400 }
      );
    }
    if (!content?.trim()) {
      return NextResponse.json(
        { error: "Isi catatan wajib diisi" },
        { status: 400 }
      );
    }
    if (content.trim().length < 10) {
      return NextResponse.json(
        { error: "Isi minimal 10 karakter" },
        { status: 400 }
      );
    }

    const note = await prisma.note.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        category: category?.trim() || "Pribadi",
      },
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan ke database" },
      { status: 500 }
    );
  }
}