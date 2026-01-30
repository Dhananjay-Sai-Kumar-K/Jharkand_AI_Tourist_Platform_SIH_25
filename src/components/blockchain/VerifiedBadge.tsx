"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShieldAlert, Loader2, Link as LinkIcon, Database } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface VerifiedBadgeProps {
    entityId: string;
    name: string;
}

export function VerifiedBadge({ entityId, name }: VerifiedBadgeProps) {
    const [verification, setVerification] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        async function checkVerification() {
            try {
                const res = await fetch(`/api/blockchain/verify/${entityId}`);
                if (res.ok) {
                    const data = await res.json();
                    setVerification(data);
                }
            } catch (error) {
                console.error("Verification fetch error:", error);
            } finally {
                setLoading(false);
            }
        }

        checkVerification();
    }, [entityId]);

    if (loading) {
        return <Loader2 className="h-4 w-4 animate-spin text-emerald-500/50" />;
    }

    if (!verification) {
        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger>
                        <Badge variant="outline" className="bg-amber-500/5 border-amber-500/20 text-amber-500/50 grayscale">
                            <ShieldAlert className="h-3 w-3 mr-1" />
                            Not Verified
                        </Badge>
                    </TooltipTrigger>
                    <TooltipContent className="bg-[#051109] border-emerald-500/20 text-white p-3 max-w-xs">
                        <p className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">Untrusted Node</p>
                        <p className="text-[10px] text-white/60">This provider has not yet been registered on the Jharkhand Heritage Blockchain.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }

    return (
        <>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Badge
                            onClick={() => setShowModal(true)}
                            className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 cursor-pointer hover:bg-emerald-500 hover:text-[#051109] transition-all group shadow-lg shadow-emerald-500/10"
                        >
                            <ShieldCheck className="h-3 w-3 mr-1 group-hover:scale-110 transition-transform" />
                            <span className="font-black uppercase tracking-[0.1em] text-[9px]">Immutable Proof</span>
                        </Badge>
                    </TooltipTrigger>
                    <TooltipContent className="bg-[#051109] border-emerald-500/20 text-white p-3 max-w-xs">
                        <p className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">Blockchain Verified</p>
                        <p className="text-[10px] text-white/60">Cryptographically signed record found on Polygon/Hyperledger simulator. Click to view certificate.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>

            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogContent className="bg-[#051109] border-emerald-500/20 text-white max-w-lg rounded-[2.5rem] overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <ShieldCheck className="h-32 w-32 text-emerald-400" />
                    </div>

                    <DialogHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                            </div>
                            <DialogTitle className="text-2xl font-black uppercase tracking-tight">Digital Authenticity Proof</DialogTitle>
                        </div>
                        <DialogDescription className="text-emerald-100/40 font-bold uppercase tracking-widest text-[10px]">
                            Neural Certificate Node: {verification.txHash.substring(0, 16)}...
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 mt-6">
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100/30">Issued To</span>
                                <Badge className="bg-emerald-500/10 text-emerald-400 border-none font-black text-[9px] uppercase">{verification.entityType}</Badge>
                            </div>
                            <p className="text-xl font-black text-white uppercase">{name}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30 block mb-1">Block Height</span>
                                <div className="font-black text-white flex items-center gap-2">
                                    <Database className="h-3 w-3 text-emerald-400" />
                                    {verification.blockNumber}
                                </div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30 block mb-1">Issue Date</span>
                                <div className="font-black text-white">
                                    {new Date(verification.issuedAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-4 rounded-2xl border border-white/5 col-span-2">
                            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30 block mb-1">Authenticating Authority</span>
                            <div className="font-black text-white uppercase text-xs">{verification.metadata.authority || "Jharkhand Tourism Board"}</div>
                        </div>

                        <div className="bg-emerald-500/5 p-6 rounded-3xl border border-emerald-500/10">
                            <div className="flex items-center gap-2 mb-3">
                                <LinkIcon className="h-3 w-3 text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Ledger Hash (Immutable)</span>
                            </div>
                            <code className="text-[10px] font-mono break-all text-white/60 leading-relaxed block bg-[#0a2212] p-4 rounded-xl border border-white/5">
                                {verification.txHash}
                            </code>
                        </div>

                        <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                            <p className="text-[10px] text-white/40 leading-relaxed italic">
                                "This certificate serves as cryptographically valid proof that the artisan/guide has completed the Jharkhand Tourism Heritage Onboarding program and their credentials have been anchored to the decentralized ledger."
                            </p>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
