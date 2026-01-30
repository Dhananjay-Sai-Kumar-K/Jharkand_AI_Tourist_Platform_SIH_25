"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Palette, Search, RefreshCw, MapPin } from "lucide-react";

interface Artisan {
    id: string;
    name: string;
    craft: string;
    village: string;
    bio?: string;
    story?: string;
    contact?: string;
}

export default function AdminArtisans() {
    const [artisans, setArtisans] = useState<Artisan[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [newArtisan, setNewArtisan] = useState({
        name: "",
        craft: "",
        village: "",
        story: "",
        bio: "",
        contact: "",
    });

    const fetchArtisans = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/artisans");
            const data = await res.json();
            setArtisans(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchArtisans();
    }, []);

    const handleAdd = async () => {
        try {
            const res = await fetch("/api/artisans", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newArtisan),
            });
            if (res.ok) {
                fetchArtisans();
                setIsAdding(false);
                setNewArtisan({ name: "", craft: "", village: "", story: "", bio: "", contact: "" });
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/artisans/${id}`, { method: "DELETE" });
            if (res.ok) fetchArtisans();
        } catch (e) {
            console.error(e);
        }
    };

    const filtered = artisans.filter(
        (a) =>
            a.name.toLowerCase().includes(search.toLowerCase()) ||
            a.craft.toLowerCase().includes(search.toLowerCase()) ||
            a.village.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Artisan Manager</h1>
                    <p className="text-gray-500">Manage Tribal Artisans and their Ancestral Crafts</p>
                </div>
                <Button onClick={() => setIsAdding(!isAdding)} className="bg-amber-600 hover:bg-amber-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {isAdding ? "Cancel" : "Add Artisan"}
                </Button>
            </div>

            {isAdding && (
                <Card className="border-amber-200 bg-amber-50/30">
                    <CardHeader>
                        <CardTitle className="text-lg">Add New Artisan</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Name</Label>
                                <Input
                                    value={newArtisan.name}
                                    onChange={(e) => setNewArtisan({ ...newArtisan, name: e.target.value })}
                                    placeholder="e.g. Rajesh Mahato"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Craft</Label>
                                <Input
                                    value={newArtisan.craft}
                                    onChange={(e) => setNewArtisan({ ...newArtisan, craft: e.target.value })}
                                    placeholder="e.g. Dokra Art"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Village</Label>
                                <Input
                                    value={newArtisan.village}
                                    onChange={(e) => setNewArtisan({ ...newArtisan, village: e.target.value })}
                                    placeholder="e.g. Bishnupur"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Contact</Label>
                                <Input
                                    value={newArtisan.contact}
                                    onChange={(e) => setNewArtisan({ ...newArtisan, contact: e.target.value })}
                                    placeholder="e.g. +91 9876543210"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>The Soul's Story (Long description)</Label>
                                <Textarea
                                    value={newArtisan.story}
                                    onChange={(e) => setNewArtisan({ ...newArtisan, story: e.target.value })}
                                    placeholder="Share the ancestral history and personal journey..."
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Button onClick={handleAdd} className="w-full bg-green-600 hover:bg-green-700">
                                    Save Artisan Profile
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>All Artisans ({filtered.length})</CardTitle>
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                className="pl-9"
                                placeholder="Search artisans..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center p-12">
                            <RefreshCw className="h-8 w-8 animate-spin text-amber-600" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((artisan) => (
                                <Card key={artisan.id} className="hover:shadow-md transition-all">
                                    <CardHeader className="pb-2">
                                        <div className="flex justify-between items-start">
                                            <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                                                {artisan.craft}
                                            </Badge>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-red-500"
                                                onClick={() => handleDelete(artisan.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <CardTitle className="text-lg mt-2">{artisan.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-1">
                                            <MapPin className="h-3 w-3" />
                                            {artisan.village}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xs text-gray-500 italic line-clamp-2 mt-2">
                                            {artisan.story || "No story shared yet..."}
                                        </p>
                                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                            <Button
                                                onClick={async () => {
                                                    const res = await fetch("/api/blockchain/mint", {
                                                        method: "POST",
                                                        body: JSON.stringify({
                                                            entityId: artisan.id,
                                                            entityType: "ARTISAN",
                                                            certificateType: "LOCAL_HERITAGE",
                                                            metadata: {
                                                                name: artisan.name,
                                                                craft: artisan.craft,
                                                                authority: "Jharkhand Tribal Board",
                                                                authenticityScore: 99.9
                                                            }
                                                        })
                                                    });
                                                    if (res.ok) alert("Heritage NFT Minted on Blockchain!");
                                                }}
                                                variant="outline"
                                                className="w-full text-[10px] font-black uppercase tracking-widest border-emerald-500/30 text-emerald-600 hover:bg-emerald-50"
                                            >
                                                <RefreshCw className="h-3 w-3 mr-2" />
                                                Mint Heritage NFT
                                            </Button>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-gray-400">ID: {artisan.id.slice(0, 8)}</span>
                                                <Button variant="ghost" size="sm" className="text-amber-600 font-bold uppercase text-[9px]">Full Profile</Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
