import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params;

        const trip = await db.savedTrip.findFirst({
            where: {
                OR: [
                    { id: id },
                    { shareId: id }
                ]
            }
        });

        if (!trip) {
            return NextResponse.json({ error: "Trip not found" }, { status: 404 });
        }

        return NextResponse.json(trip);
    } catch (error) {
        console.error("Error fetching trip:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
