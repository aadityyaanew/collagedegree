import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import Mentor from "@/models/Mentor";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await dbConnect();
    const mentors = await Mentor.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json(
      mentors.map((m) => ({ ...m, _id: m._id.toString() }))
    );
  } catch (error) {
    console.error("Failed to fetch mentors:", error);
    return NextResponse.json(
      { error: "Failed to fetch mentors" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const mentor = await Mentor.create({
      name: String(body.name || "").trim(),
      role: String(body.role || "Career Advisor").trim(),
      experience: String(body.experience || "").trim(),
      expertise: String(body.expertise || "").trim(),
      image: String(body.image || "").trim(),
      order: Number(body.order) || 0,
    });

    revalidatePath("/");
    revalidatePath("/admin/mentors");

    return NextResponse.json(
      { ...mentor.toObject(), _id: mentor._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create mentor:", error);
    return NextResponse.json(
      { error: "Failed to create mentor" },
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

    const updated = await Mentor.findByIdAndUpdate(
      id,
      {
        $set: {
          name: String(rest.name || "").trim(),
          role: String(rest.role || "Career Advisor").trim(),
          experience: String(rest.experience || "").trim(),
          expertise: String(rest.expertise || "").trim(),
          image: String(rest.image || "").trim(),
          order: Number(rest.order) || 0,
        },
      },
      { new: true, runValidators: true }
    ).lean();

    revalidatePath("/");
    revalidatePath("/admin/mentors");

    return NextResponse.json({ ...updated, _id: updated._id.toString() });
  } catch (error) {
    console.error("Failed to update mentor:", error);
    return NextResponse.json(
      { error: "Failed to update mentor" },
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

    await Mentor.findByIdAndDelete(id);
    revalidatePath("/");
    revalidatePath("/admin/mentors");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete mentor:", error);
    return NextResponse.json(
      { error: "Failed to delete mentor" },
      { status: 500 }
    );
  }
}
