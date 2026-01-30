"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Compass, Search, RefreshCw, MapPin, Globe } from "lucide-react";

interface Guide {
    id: string;
    name: string;
    specialty: string;
    location: string;
    languages: string;
    experience?: string;
    philosophy?: string;
    contact?: string;
}

export default function AdminGuides() {
    const [guides, setGuides] = useState<Guide[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [newGuide, setNewGuide] = useState({
        name: "",
        specialty: "",
        location: "",
        languages: "",
        experience: "",
        philosophy: "",
        contact: "",
    });

    const fetchGuides = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/guides");
            const data = await res.json();
            setGuides(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchGuides();
    }, []);

    const handleAdd = async () => {
        try {
            const res = await fetch("/api/guides", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newGuide),
            });
            if (res.ok) {
                fetchGuides();
                setIsAdding(false);
                setNewGuide({
                    name: "",
                    specialty: "",
                    location: "",
                    languages: "",
                    experience: "",
                    philosophy: "",
                    contact: "",
                });
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/guides/${id}`, { method: "DELETE" });
            if (res.ok) fetchGuides();
        } catch (e) {
            console.error(e);
        }
    };

    const filtered = guides.filter(
        (g) =>
            g.name.toLowerCase().includes(search.toLowerCase()) ||
            g.specialty.toLowerCase().includes(search.toLowerCase()) ||
            g.location.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Guide Manager</h1>
                    <p className="text-gray-500">Manage Local Experts and Wisdom Keepers</p>
                </div>
                <Button onClick={() => setIsAdding(!isAdding)} className="bg-orange-600 hover:bg-orange-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {isAdding ? "Cancel" : "Add Guide"}
                </Button>
            </div>

            {isAdding && (
                <Card className="border-orange-200 bg-orange-50/30">
                    <CardHeader>
                        <CardTitle className="text-lg">Add New Guide</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Name</Label>
                                <Input
                                    value={newGuide.name}
                                    onChange={(e) => setNewGuide({ ...newGuide, name: e.target.value })}
                                    placeholder="e.g. Vikram Singh"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Specialty</Label>
                                <Input
                                    value={newGuide.specialty}
                                    onChange={(e) => setNewGuide({ ...newGuide, specialty: e.target.value })}
                                    placeholder="e.g. Cultural Heritage Tours"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Location (City/Region)</Label>
                                <Input
                                    value={newGuide.location}
                                    onChange={(e) => setNewGuide({ ...newGuide, location: e.target.value })}
                                    placeholder="e.g. Ranchi"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Languages (Comma separated)</Label>
                                <Input
                                    value={newGuide.languages}
                                    onChange={(e) => setNewGuide({ ...newGuide, languages: e.target.value })}
                                    placeholder="e.g. English, Hindi, Santhali"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Experience</Label>
                                <Input
                                    value={newGuide.experience}
                                    onChange={(e) => setNewGuide({ ...newGuide, experience: e.target.value })}
                                    placeholder="e.g. 8 years"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Contact Info</Label>
                                <Input
                                    value={newGuide.contact}
                                    onChange={(e) => setNewGuide({ ...newGuide, contact: e.target.value })}
                                    placeholder="Email or Phone"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Journey Philosophy (Their wisdom)</Label>
                                <Textarea
                                    value={newGuide.philosophy}
                                    onChange={(e) => setNewGuide({ ...newGuide, philosophy: e.target.value })}
                                    placeholder="What is their approach to sharing their culture?"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Button onClick={handleAdd} className="w-full bg-green-600 hover:bg-green-700">
                                    Save Guide Profile
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>All Guides ({filtered.length})</CardTitle>
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                className="pl-9"
                                placeholder="Search guides..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center p-12">
                            <RefreshCw className="h-8 w-8 animate-spin text-orange-600" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((guide) => (
                                <Card key={guide.id} className="hover:shadow-md transition-all">
                                    <CardHeader className="pb-2">
                                        <div className="flex justify-between items-start">
                                            <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                                                {guide.specialty}
                                            </Badge>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-red-500"
                                                onClick={() => handleDelete(guide.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <CardTitle className="text-lg mt-2">{guide.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-1">
                                            <MapPin className="h-3 w-3" />
                                            {guide.location}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {guide.languages.split(",").map((l, i) => (
                                                <Badge key={i} variant="secondary" className="text-[10px] bg-gray-100">
                                                    <Globe className="h-2 w-2 mr-1" />
                                                    {l.trim()}
                                                </Badge>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-500 italic line-clamp-2 mt-3">
                                            "{guide.philosophy || "No philosophy shared yet..."}"
                                        </p>
                                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                            <Button
                                                onClick={async () => {
                                                    const res = await fetch("/api/blockchain/mint", {
                                                        method: "POST",
                                                        body: JSON.stringify({
                                                            entityId: guide.id,
                                                            entityType: "GUIDE",
                                                            certificateType: "GUIDE_REGISTRY",
                                                            metadata: {
                                                                name: guide.name,
                                                                specialty: guide.specialty,
                                                                authority: "Forest Department of Jharkhand",
                                                                licenseStatus: "VALID"
                                                            }
                                                        })
                                                    });
                                                    if (res.ok) alert("Guide Identity Anchored to Blockchain!");
                                                }}
                                                variant="outline"
                                                className="w-full text-[10px] font-black uppercase tracking-widest border-orange-500/30 text-orange-600 hover:bg-orange-50"
                                            >
                                                <RefreshCw className="h-3 w-3 mr-2" />
                                                Anchor to Ledger
                                            </Button>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-gray-400">{guide.experience} Exp</span>
                                                <Button variant="ghost" size="sm" className="text-orange-600 font-bold uppercase text-[9px]">Edit Profile</Button>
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
