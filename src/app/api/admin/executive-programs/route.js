import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import ExecutiveProgram from "@/models/ExecutiveProgram";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await dbConnect();
    const programs = await ExecutiveProgram.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json(
      programs.map((p) => ({ ...p, _id: p._id.toString() }))
    );
  } catch (error) {
    console.error("Failed to fetch executive programs:", error);
    return NextResponse.json(
      { error: "Failed to fetch programs" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const highlights = Array.isArray(body.highlights)
      ? body.highlights.map((h) => String(h).trim()).filter(Boolean)
      : String(body.highlights || "")
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean);

    const program = await ExecutiveProgram.create({
      title: String(body.title || "").trim(),
      university: String(body.university || "").trim(),
      category: ["iim", "iit", "global"].includes(body.category)
        ? body.category
        : "iim",
      duration: String(body.duration || "").trim(),
      format: String(body.format || "Online Live").trim(),
      fee: String(body.fee || "").trim(),
      logo: String(body.logo || "").trim(),
      highlights,
      link: String(body.link || "").trim(),
      order: Number(body.order) || 0,
    });

    revalidatePath("/");
    revalidatePath("/admin/executive-programs");

    return NextResponse.json(
      { ...program.toObject(), _id: program._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create executive program:", error);
    return NextResponse.json(
      { error: "Failed to create program" },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { id, ...rest } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const highlights = Array.isArray(rest.highlights)
      ? rest.highlights.map((h) => String(h).trim()).filter(Boolean)
      : String(rest.highlights || "")
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean);

    const updated = await ExecutiveProgram.findByIdAndUpdate(
      id,
      {
        $set: {
          title: String(rest.title || "").trim(),
          university: String(rest.university || "").trim(),
          category: ["iim", "iit", "global"].includes(rest.category)
            ? rest.category
            : "iim",
          duration: String(rest.duration || "").trim(),
          format: String(rest.format || "Online Live").trim(),
          fee: String(rest.fee || "").trim(),
          logo: String(rest.logo || "").trim(),
          highlights,
          link: String(rest.link || "").trim(),
          order: Number(rest.order) || 0,
        },
      },
      { new: true, runValidators: true }
    ).lean();

    revalidatePath("/");
    revalidatePath("/admin/executive-programs");

    return NextResponse.json({ ...updated, _id: updated._id.toString() });
  } catch (error) {
    console.error("Failed to update executive program:", error);
    return NextResponse.json(
      { error: "Failed to update program" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    await ExecutiveProgram.findByIdAndDelete(id);
    revalidatePath("/");
    revalidatePath("/admin/executive-programs");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete executive program:", error);
    return NextResponse.json(
      { error: "Failed to delete program" },
      { status: 500 }
    );
  }
}
