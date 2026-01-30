import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
    try {
        const guides = await db.guide.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(guides);
    } catch (error) {
        console.error("Error fetching guides:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, bio, specialty, languages, contact, location, experience, philosophy } = body;

        if (!name || !specialty) {
            return NextResponse.json({ error: "Name and specialty are required" }, { status: 400 });
        }

        const guide = await db.guide.create({
            data: {
                name,
                bio,
                specialty,
                languages: Array.isArray(languages) ? languages.join(", ") : languages,
                contact,
                location,
                experience,
                philosophy,
            },
        });

        return NextResponse.json(guide, { status: 201 });
    } catch (error) {
        console.error("Error creating guide:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
