"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Palette, Compass, ArrowRight, BarChart3, Users, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function AdminDashboard() {
    const modules = [
        {
            title: "Destinations",
            description: "Manage sacred sites, waterfalls, and historic landmarks.",
            icon: <MapPin className="h-8 w-8 text-amber-600" />,
            link: "/admin/destinations",
            color: "amber",
            count: "Check List"
        },
        {
            title: "Artisans",
            description: "Support tribal creators & maintain their ancestral stories.",
            icon: <Palette className="h-8 w-8 text-orange-600" />,
            link: "/admin/artisans",
            color: "orange",
            count: "Check List"
        },
        {
            title: "Guides",
            description: "Manage wisdom keepers and local expert profiles.",
            icon: <Compass className="h-8 w-8 text-red-600" />,
            link: "/admin/guides",
            color: "red",
            count: "Check List"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto p-8 space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
                    Jharkhand Portal <span className="text-amber-600">Command Center</span>
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    You are the steward of the tribal heartbeat. Manage the data that powers the sacred journeys.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {modules.map((m, i) => (
                    <Card key={i} className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-amber-400 overflow-hidden transform hover:-translate-y-2">
                        <CardHeader className="space-y-4">
                            <div className={`w-16 h-16 rounded-2xl bg-${m.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                {m.icon}
                            </div>
                            <div className="space-y-1">
                                <CardTitle className="text-2xl">{m.title}</CardTitle>
                                <CardDescription className="text-md">{m.description}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Link href={m.link}>
                                <Button className={`w-full bg-${m.color}-600 hover:bg-${m.color}-700 text-white font-bold py-6`}>
                                    Manage {m.title}
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-gray-900 text-white border-none shadow-xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-6 w-6 text-amber-500" />
                            System Health
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                            <span className="text-gray-400">Database Status</span>
                            <Badge className="bg-green-500">Operational</Badge>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                            <span className="text-gray-400">AI Planner Sync</span>
                            <Badge className="bg-green-500">Connected</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-400">Last Content Update</span>
                            <span className="text-amber-400 text-sm font-mono">Just Now</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-amber-50 border-2 border-amber-200 shadow-xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-amber-900">
                            <ShieldCheck className="h-6 w-6 text-amber-600" />
                            Admin Wisdom
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-amber-800 text-sm italic space-y-3">
                        <p>"Data is the thread; you are the weaver. Every entry brings a soul closer to the homeland."</p>
                        <div className="pt-4 flex items-center gap-4">
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full bg-amber-200 border-2 border-white flex items-center justify-center text-xs font-bold text-amber-700">A</div>
                                <div className="w-8 h-8 rounded-full bg-orange-200 border-2 border-white flex items-center justify-center text-xs font-bold text-orange-700">G</div>
                                <div className="w-8 h-8 rounded-full bg-red-200 border-2 border-white flex items-center justify-center text-xs font-bold text-red-700">D</div>
                            </div>
                            <span className="text-xs font-bold">Interconnected Ecosystem Active</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
