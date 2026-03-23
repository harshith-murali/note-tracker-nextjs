import connectDb from "@/db/index.js";
import Note from "@/models/index.js";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    await connectDb();
    const body = await request.json();
    const note = await Note.findByIdAndUpdate(
      id,
      { ...body },
      { new: true, runValidators: true },
    );
    return NextResponse.json({ success: true, data: note }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await connectDb();
    const note = await Note.findByIdAndDelete(id);

    if (!note) {
      return NextResponse(
        {
          success: false,
          error: "Note not found",
        },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
