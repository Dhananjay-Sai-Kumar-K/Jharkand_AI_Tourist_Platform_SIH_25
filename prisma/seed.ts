import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const destinations = [
    { name: "Ancient tank and temple remains, Benisagar", category: "Historic", fee: "Free", latitude: 21.985, longitude: 85.8905, city: "Ranchi" },
    { name: "Ruam mud fort, Royam", category: "Historic", fee: "Free", latitude: 22.6289, longitude: 86.3864, city: "Jamshedpur" },
    { name: "Joi Da Temple, Kurli", category: "Historic", fee: "Free", latitude: 22.9452, longitude: 86.0089, city: "Bokaro" },
    { name: "Maa Dewri Mandir", category: "Historic", fee: "Free", latitude: 23.0461, longitude: 85.6828, city: "Ranchi" },
    { name: "Durga and other temples, Haradih", category: "Historic", fee: "Free", latitude: 23.1466, longitude: 85.6944, city: "Ranchi" },
    { name: "Baba Baidyanath Temple, Deoghar", category: "Historic", fee: "Free", latitude: 24.4925, longitude: 86.7, city: "Deoghar" },
    { name: "Naulakha Temple, Deoghar", category: "Historic", fee: "Free", latitude: 24.4773, longitude: 86.7081, city: "Deoghar" },
    { name: "Palamau Fort", category: "Historic", fee: "Free", latitude: 24.0, longitude: 83.87, city: "Palamau" },
    { name: "Maluti Temples", category: "Historic", fee: "Free", latitude: 24.159, longitude: 87.675, city: "Dumka" },
    { name: "Lodh Falls", category: "Waterfall", fee: "10 INR", latitude: 23.47886, longitude: 84.01863, city: "Latehar" },
    { name: "Hirni Falls", category: "Waterfall", fee: "Free", latitude: 22.80766, longitude: 85.36451, city: "Ranchi" },
    { name: "Usri Falls", category: "Waterfall", fee: "Free", latitude: 24.2, longitude: 86.4, city: "Giridih" },
    { name: "Panchghagh Falls", category: "Waterfall", fee: "Free", latitude: 23.16, longitude: 85.59, city: "Ranchi" },
    { name: "Sita Falls", category: "Waterfall", fee: "Free", latitude: 23.3441, longitude: 85.309562, city: "Ranchi" },
    { name: "Basukinath Dham", category: "Temple", fee: "Free", latitude: 24.386, longitude: 87.08, city: "Dumka" },
    { name: "Bindudham", category: "Temple", fee: "Free", latitude: 24.8566, longitude: 87.7776, city: "Godda" },
    { name: "Sammed Shikharji", category: "Temple", fee: "Free", latitude: 23.96, longitude: 86.14, city: "Giridih" },
    { name: "Harihar Dham", category: "Temple", fee: "Free", latitude: 24.07, longitude: 85.82, city: "Hazaribagh" },
    { name: "Naulakha Temple", category: "Temple", fee: "Free", latitude: 24.49, longitude: 86.71, city: "Deoghar" },
    { name: "Dalma Wildlife Sanctuary", category: "Wildlife Sanctuary", fee: "5 INR", latitude: 22.85, longitude: 86.15, city: "Jamshedpur" },
    { name: "Gautam Buddha Wildlife Sanctuary", category: "Wildlife Sanctuary", fee: "20 INR", latitude: 24.0, longitude: 85.37, city: "Hazaribagh" },
    { name: "Koderma Wildlife Sanctuary", category: "Wildlife Sanctuary", fee: "20 INR", latitude: 24.45, longitude: 85.56, city: "Koderma" },
    { name: "Palkot Wildlife Sanctuary", category: "Wildlife Sanctuary", fee: "20 INR", latitude: 23.13, longitude: 84.7, city: "Gumla" },
    { name: "Dimna Lake", category: "Lake", fee: "Free", latitude: 22.75, longitude: 86.25, city: "Jamshedpur" },
    { name: "Maithon Lake", category: "Lake", fee: "Free", latitude: 23.85, longitude: 86.45, city: "Dhanbad" },
    { name: "Topchanchi Lake", category: "Lake", fee: "Free", latitude: 23.92, longitude: 85.99, city: "Dhanbad" },
    { name: "Hudco Lake", category: "Lake", fee: "Free", latitude: 23.35, longitude: 85.31, city: "Ranchi" },
    { name: "Getalsud Lake", category: "Lake", fee: "Free", latitude: 23.4, longitude: 85.2, city: "Ranchi" },
    { name: "Maithon Dam", category: "Dam", fee: "Free", latitude: 23.85, longitude: 86.45, city: "Dhanbad" },
    { name: "Konar Dam", category: "Dam", fee: "Free", latitude: 23.9, longitude: 85.8, city: "Hazaribagh" },
    { name: "Tilaiya Dam", category: "Dam", fee: "Free", latitude: 24.45, longitude: 85.95, city: "Koderma" },
    { name: "Patratu Dam", category: "Dam", fee: "Free", latitude: 23.63, longitude: 85.34, city: "Ramgarh" },
    { name: "Ghatshila", category: "Hill Station", fee: "Free", latitude: 22.58, longitude: 86.4, city: "East Singhbhum" },
    { name: "Parasnath Hill", category: "Hill", fee: "Free", latitude: 23.96, longitude: 86.14, city: "Giridih" },
    { name: "McCluskieganj", category: "Hill Station", fee: "Free", latitude: 23.69, longitude: 85.37, city: "Ranchi" },
];

const artisans = [
    {
        name: "Sohan Mahato",
        community: "Mahato",
        craft: "Dokra Metal Art",
        village: "Khunti",
        bio: "Master of ancestral lost-wax casting technique.",
        experience: 25,
        rating: 4.8,
        contact: "+91 98765 43210",
        story: "Started at age 10, carrying forward the 4000-year-old Dokra legacy."
    },
    {
        name: "Sumati Devi",
        community: "Santhal",
        craft: "Sohrai Painting",
        village: "Hazaribagh",
        bio: "Specialist in ritual wall art of Jharkhand.",
        experience: 15,
        rating: 4.9,
        contact: "+91 87654 32109",
        story: "Her murals represent the deep bond between nature and tribal life."
    }
];

const guides = [
    {
        name: "Rajesh Soren",
        specialty: "Wildlife & Trekking",
        location: "Dalma Hills",
        languages: "English, Hindi, Santhali",
        experience: 8,
        rating: 4.7,
        bio: "Expert in elephant tracking and forest trails.",
        philosophy: "Nature is our mother, we must walk through her with respect."
    },
    {
        name: "Anjali Munda",
        specialty: "Cultural Storytelling",
        location: "Ranchi",
        languages: "English, Hindi, Mundari",
        experience: 5,
        rating: 4.9,
        bio: "Preserving Mundari oral traditions through guided tours.",
        philosophy: "Every stone in Jharkhand has a song to sing."
    }
];

async function main() {
    console.log("Seeding started...");

    // Seed Destinations
    for (const dest of destinations) {
        const existing = await prisma.destination.findFirst({
            where: { name: dest.name }
        });
        if (!existing) {
            await prisma.destination.create({ data: dest });
        }
    }

    // Seed Artisans
    for (const artisan of artisans) {
        const existing = await prisma.artisan.findFirst({
            where: { name: artisan.name }
        });
        if (!existing) {
            await prisma.artisan.create({ data: artisan });
        }
    }

    // Seed Guides
    for (const guide of guides) {
        const existing = await prisma.guide.findFirst({
            where: { name: guide.name }
        });
        if (!existing) {
            await prisma.guide.create({ data: guide });
        }
    }

    // Seed Blockchain Records for Artisans
    const dbArtisans = await prisma.artisan.findMany();
    for (const artisan of dbArtisans) {
        const existingRecord = await prisma.blockchainRecord.findFirst({
            where: { entityId: artisan.id }
        });
        if (!existingRecord) {
            await prisma.blockchainRecord.create({
                data: {
                    entityId: artisan.id,
                    entityType: "ARTISAN",
                    certificateType: "LOCAL_HERITAGE",
                    txHash: `0x${Math.random().toString(16).substring(2, 66)}`,
                    blockNumber: 6842000 + Math.floor(Math.random() * 1000),
                    metadata: JSON.stringify({
                        name: artisan.name,
                        craft: artisan.craft,
                        authority: "Jharkhand Tribal Cooperative Board",
                        authenticityScore: 99.8
                    })
                }
            });
        }
    }

    // Seed Blockchain Records for Guides
    const dbGuides = await prisma.guide.findMany();
    for (const guide of dbGuides) {
        const existingRecord = await prisma.blockchainRecord.findFirst({
            where: { entityId: guide.id }
        });
        if (!existingRecord) {
            await prisma.blockchainRecord.create({
                data: {
                    entityId: guide.id,
                    entityType: "GUIDE",
                    certificateType: "GUIDE_REGISTRY",
                    txHash: `0x${Math.random().toString(16).substring(2, 66)}`,
                    blockNumber: 6841000 + Math.floor(Math.random() * 1000),
                    metadata: JSON.stringify({
                        name: guide.name,
                        specialty: guide.specialty,
                        authority: "Forest Department of Jharkhand",
                        licenseStatus: "VALID"
                    })
                }
            });
        }
    }

    console.log("Seeding finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
