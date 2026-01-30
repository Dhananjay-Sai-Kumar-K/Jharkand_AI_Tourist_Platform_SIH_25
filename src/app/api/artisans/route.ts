import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
    try {
        const artisans = await db.artisan.findMany({
            include: {
                products: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(artisans);
    } catch (error) {
        console.error("Error fetching artisans:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, craft, bio, location, contact, story, village } = body;

        if (!name || !craft || !village) {
            return NextResponse.json({ error: "Name, craft, and village are required" }, { status: 400 });
        }

        const artisan = await db.artisan.create({
            data: {
                name,
                craft,
                bio,
                location,
                contact,
                story,
                village,
            },
        });

        return NextResponse.json(artisan, { status: 201 });
    } catch (error) {
        console.error("Error creating artisan:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
