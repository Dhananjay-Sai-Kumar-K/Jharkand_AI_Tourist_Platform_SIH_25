import { NextRequest, NextResponse } from "next/server";
import { BlockchainService } from "@/lib/blockchain";

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = params.id;
        const verification = await BlockchainService.verifyCertificate(id);

        if (!verification) {
            return NextResponse.json(
                { message: "No blockchain record found for this entity" },
                { status: 404 }
            );
        }

        return NextResponse.json(verification);
    } catch (error) {
        console.error("Blockchain verification error:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
