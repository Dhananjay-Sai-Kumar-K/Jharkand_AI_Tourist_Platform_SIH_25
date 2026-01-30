"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit2, MapPin, Search, RefreshCw } from "lucide-react";

interface Destination {
    id: string;
    name: string;
    category: string;
    city: string;
    fee: string;
}

export default function AdminDestinations() {
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [newDest, setNewDest] = useState({
        name: "",
        category: "Waterfall",
        city: "",
        fee: "Free"
    });

    const fetchDestinations = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/destinations");
            const data = await res.json();
            setDestinations(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDestinations();
    }, []);

    const handleAdd = async () => {
        try {
            const res = await fetch("/api/destinations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newDest)
            });
            if (res.ok) {
                fetchDestinations();
                setIsAdding(false);
                setNewDest({ name: "", category: "Waterfall", city: "", fee: "Free" });
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`/api/destinations/${id}`, { method: "DELETE" });
            if (res.ok) fetchDestinations();
        } catch (e) {
            console.error(e);
        }
    };

    const filtered = destinations.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.city.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Destinations Manager</h1>
                    <p className="text-gray-500">Add, Edit, and Manage Jharkhand Tourism Sites</p>
                </div>
                <Button onClick={() => setIsAdding(!isAdding)} className="bg-amber-600 hover:bg-amber-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {isAdding ? "Cancel" : "Add Destination"}
                </Button>
            </div>

            {isAdding && (
                <Card className="border-amber-200 bg-amber-50/30">
                    <CardHeader>
                        <CardTitle className="text-lg">Add New Site</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <Label>Name</Label>
                                <Input
                                    value={newDest.name}
                                    onChange={e => setNewDest({ ...newDest, name: e.target.value })}
                                    placeholder="e.g. Hundru Falls"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>City</Label>
                                <Input
                                    value={newDest.city}
                                    onChange={e => setNewDest({ ...newDest, city: e.target.value })}
                                    placeholder="e.g. Ranchi"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                    value={newDest.category}
                                    onChange={e => setNewDest({ ...newDest, category: e.target.value })}
                                >
                                    <option>Waterfall</option>
                                    <option>Temple</option>
                                    <option>Historic</option>
                                    <option>Lake</option>
                                    <option>Wildlife Sanctuary</option>
                                </select>
                            </div>
                            <div className="space-y-2 flex items-end">
                                <Button onClick={handleAdd} className="w-full bg-green-600 hover:bg-green-700">Save Destination</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>All Sites ({filtered.length})</CardTitle>
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                className="pl-9"
                                placeholder="Search sites..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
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
                            {filtered.map(dest => (
                                <Card key={dest.id} className="hover:shadow-md transition-shadow">
                                    <CardHeader className="pb-2">
                                        <div className="flex justify-between items-start">
                                            <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                                                {dest.category}
                                            </Badge>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDelete(dest.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <CardTitle className="text-lg mt-2">{dest.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-1">
                                            <MapPin className="h-3 w-3" />
                                            {dest.city}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-sm font-medium text-gray-600">Entry: {dest.fee}</span>
                                            <Button variant="outline" size="sm">
                                                <Edit2 className="h-3 w-3 mr-1" /> Edit
                                            </Button>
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
