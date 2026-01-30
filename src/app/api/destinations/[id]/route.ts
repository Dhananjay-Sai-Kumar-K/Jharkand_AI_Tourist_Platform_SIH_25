import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = params;
        const body = await req.json();

        const destination = await db.destination.update({
            where: { id },
            data: body,
        });

        return NextResponse.json(destination);
    } catch (error) {
        console.error("Error updating destination:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = params;

        await db.destination.delete({
            where: { id },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("Error deleting destination:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
