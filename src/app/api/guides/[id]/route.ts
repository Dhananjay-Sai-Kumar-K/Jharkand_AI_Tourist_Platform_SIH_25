import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        await db.guide.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Guide deleted successfully" });
    } catch (error) {
        console.error("Error deleting guide:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
