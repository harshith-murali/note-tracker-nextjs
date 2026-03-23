import connectDb from "@/db/index.js";
import Note from "@/models/index.js";
import { NextResponse } from "next/server";

export async function GET(){
    try{
        await connectDb()
        const notes = await Note.find()

        return NextResponse.json({
            success : true,
            data: notes
        }, {status : 201})
    }catch(error){
        return NextResponse.json({
            success : false,
            error : error.message
        }, {status : 501})
    }
}

export async function POST(request) {
    try {
        await connectDb();

        const body = await request.json();
        const { title, content } = body;

        // Validation
        if (!title || !content) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Title and content are required",
                },
                { status: 400 }
            );
        }

        // Create note safely
        const note = await Note.create({
            title,
            content,
        });

        return NextResponse.json(
            {
                success : true,
                data : note
            },
            {status : 201}
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                error: error.message,
            },
            { status: 500 }
        );
    }
}