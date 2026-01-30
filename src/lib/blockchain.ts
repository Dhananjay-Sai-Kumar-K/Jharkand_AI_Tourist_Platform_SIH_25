import { db as prisma } from "./db";
import crypto from "crypto";

export type EntityType = "ARTISAN" | "GUIDE";
export type CertificateType = "LOCAL_HERITAGE" | "GUIDE_REGISTRY";

export interface BlockchainMetadata {
    name: string;
    issueDate: string;
    authority: string;
    details: string;
    authenticityScore?: number;
}

export class BlockchainService {
    /**
     * Simulates minting a certificate on the blockchain.
     * In a real app, this would interact with Polygon (via ethers.js) 
     * or a Hyperledger Fabric peer.
     */
    static async mintCertificate(
        entityId: string,
        entityType: EntityType,
        certificateType: CertificateType,
        metadata: BlockchainMetadata
    ) {
        // Generate a simulated transaction hash
        const seed = `${entityId}-${entityType}-${Date.now()}`;
        const txHash = `0x${crypto.createHash("sha256").update(seed).digest("hex")}`;

        // Simulate a block number
        const blockNumber = Math.floor(Math.random() * 1000000) + 5000000;

        const record = await prisma.blockchainRecord.create({
            data: {
                entityId,
                entityType,
                certificateType,
                txHash,
                blockNumber,
                metadata: JSON.stringify(metadata),
            },
        });

        return record;
    }

    /**
     * Verifies the authenticity of a certificate.
     */
    static async verifyCertificate(entityId: string) {
        const record = await prisma.blockchainRecord.findFirst({
            where: { entityId },
            orderBy: { issuedAt: "desc" },
        });

        if (!record) return null;

        return {
            ...record,
            metadata: JSON.parse(record.metadata || "{}") as BlockchainMetadata,
            isAuthentic: true, // In simulation, existence in DB implies verification
        };
    }

    /**
     * Returns a simulated blockchain network status
     */
    static getNetworkStatus() {
        return {
            network: "Jharkhand Heritage Mainnet (Simulated Polygon Node)",
            status: "Operational",
            latency: "12ms",
            lastBlock: 6742091,
            consensus: "Proof of Authority (PoA)",
        };
    }
}
