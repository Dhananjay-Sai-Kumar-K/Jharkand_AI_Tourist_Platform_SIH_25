import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { title, data, summary } = body;

        if (!title || !data) {
            return NextResponse.json({ error: "Title and data are required" }, { status: 400 });
        }

        const savedTrip = await db.savedTrip.create({
            data: {
                title,
                data: typeof data === 'string' ? data : JSON.stringify(data),
                summary
            }
        });

        return NextResponse.json(savedTrip, { status: 201 });
    } catch (error) {
        console.error("Error saving trip:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
