import { NextRequest, NextResponse } from "next/server";
import { BlockchainService, EntityType, CertificateType } from "@/lib/blockchain";

export async function POST(req: NextRequest) {
    try {
        const { entityId, entityType, certificateType, metadata } = await req.json();

        if (!entityId || !entityType || !certificateType || !metadata) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        const record = await BlockchainService.mintCertificate(
            entityId,
            entityType as EntityType,
            certificateType as CertificateType,
            metadata
        );

        return NextResponse.json(record);
    } catch (error) {
        console.error("Blockchain minting error:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
