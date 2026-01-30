"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Maximize2, X, Compass, Zap } from "lucide-react";
import Script from "next/script";

interface VRPreviewProps {
    isOpen: boolean;
    onClose: () => void;
    siteName: string;
    panoramaUrl?: string;
}

export default function VRPreview({ isOpen, onClose, siteName, panoramaUrl }: VRPreviewProps) {
    const [isAframeLoaded, setIsAframeLoaded] = useState(false);

    // Default premium 360 panoramas for key sites
    const defaultPanoramas: Record<string, string> = {
        "Netarhat": "https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&q=80&w=2000", // Placeholder for actual 360
        "Betla National Park": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000",
        "Lodh Falls": "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=2000",
    };

    const currentPanorama = panoramaUrl || defaultPanoramas[siteName] || "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=2000";

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl h-[80vh] bg-[#051109] border-emerald-500/20 text-white rounded-[2.5rem] overflow-hidden p-0">
                <div className="absolute top-6 left-6 z-50 pointer-events-none">
                    <Badge className="bg-emerald-500 text-[#051109] font-black uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                        <Maximize2 className="h-4 w-4" />
                        360° HYPER-SENSE PREVIEW
                    </Badge>
                    <DialogTitle className="text-3xl font-black text-white mt-4 uppercase tracking-tighter drop-shadow-2xl">
                        {siteName}
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                        Virtual exploration of the sacred sites of Jharkhand.
                    </DialogDescription>
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-50 flex items-center justify-between pointer-events-none">
                    <div className="p-4 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 max-w-sm">
                        <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                            <Compass className="h-3 w-3" />
                            Navigation Active
                        </p>
                        <p className="text-[11px] text-white/70 font-medium">Use your mouse or drag to explore the ancient echoes of this sacred location.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center pointer-events-auto cursor-pointer hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all">
                            <Zap className="h-5 w-5 text-emerald-400" />
                        </div>
                    </div>
                </div>

                {/* A-Frame 360 Scene */}
                <div className="w-full h-full relative">
                    <Script
                        src="https://aframe.io/releases/1.4.0/aframe.min.js"
                        onLoad={() => setIsAframeLoaded(true)}
                    />

                    {isAframeLoaded ? (
                        <div className="w-full h-full">
                            {/* @ts-ignore */}
                            <a-scene embedded style={{ height: '100%', width: '100%' }}>
                                {/* @ts-ignore */}
                                <a-assets>
                                    <img id="panorama" src={currentPanorama} crossOrigin="anonymous" />
                                </a-assets>
                                {/* @ts-ignore */}
                                <a-sky src="#panorama" rotation="0 -90 0"></a-sky>
                                {/* @ts-ignore */}
                                <a-entity camera look-controls></a-entity>
                            </a-scene>
                        </div>
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-[#0a2212]/50">
                            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                            <p className="text-emerald-500 font-black uppercase tracking-widest text-xs">Initializing Neural Reality...</p>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
