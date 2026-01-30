import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const destinations = await db.destination.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(destinations);
    } catch (error) {
        console.error("Error fetching destinations:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, category, description, fee, latitude, longitude, city } = body;

        if (!name || !category || !city) {
            return NextResponse.json({ error: "Name, category, and city are required" }, { status: 400 });
        }

        const destination = await db.destination.create({
            data: {
                name,
                category,
                description,
                fee,
                latitude: parseFloat(latitude) || 0,
                longitude: parseFloat(longitude) || 0,
                city,
            },
        });

        return NextResponse.json(destination, { status: 201 });
    } catch (error) {
        console.error("Error creating destination:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
