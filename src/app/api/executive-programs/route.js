import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ExecutiveProgram from "@/models/ExecutiveProgram";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const conn = await dbConnect();
    if (!conn) return NextResponse.json([]);

    const programs = await ExecutiveProgram.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json(
      programs.map((p) => ({ ...p, _id: p._id.toString() }))
    );
  } catch (error) {
    console.error("Failed to fetch executive programs:", error);
    return NextResponse.json([], { status: 500 });
  }
}
