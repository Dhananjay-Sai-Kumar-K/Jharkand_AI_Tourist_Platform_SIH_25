import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
    try {
        const geoDir = path.join(process.cwd(), "public", "geojson");

        if (!fs.existsSync(geoDir)) {
            return NextResponse.json({ layers: [] });
        }

        const files = fs.readdirSync(geoDir);
        const layers = files
            .filter(file => file.endsWith(".geojson"))
            .map(file => {
                const stats = fs.statSync(path.join(geoDir, file));
                return {
                    name: file.replace(".geojson", ""),
                    filename: file,
                    size: (stats.size / (1024 * 1024)).toFixed(2) + " MB",
                    url: `/geojson/${file}`
                };
            });

        return NextResponse.json({ layers });
    } catch (error) {
        console.error("Error listing geo layers:", error);
        return NextResponse.json({ error: "Failed to list geo layers" }, { status: 500 });
    }
}
