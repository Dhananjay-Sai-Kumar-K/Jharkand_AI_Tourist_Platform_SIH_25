import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { destinations, preferences } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "" || apiKey === "your-gemini-api-key-here") {
      return NextResponse.json(generateLocalRankings(destinations, preferences));
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are an AI Travel Curator specializing in Jharkhand, India.
      Given a list of destinations and a user's preferences, rank the top 15 most relevant destinations.
      
      User Profile:
      - Traveler Type: ${preferences.travelerType}
      - Interests: ${preferences.interests.join(", ")}
      - Budget: ${preferences.budget}
      
      Destinations (JSON):
      ${JSON.stringify(destinations)}
      
      Instructions:
      1. Analyze each destination against the user's interests.
      2. Assign a "matchScore" from 0 to 100 for each destination.
      3. Return ONLY the top 15 destinations that best fit the profile.
      4. For each destination, include a short "matchReason" (1 sentence) explaining why it fits this specific traveler.
      
      Output Format (JSON Array only):
      [
        {
          "id": "destination-id",
          "matchScore": number,
          "matchReason": "string"
        },
        ...
      ]
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const rankings = JSON.parse(jsonString);

    return NextResponse.json(rankings);
  } catch (error) {
    console.error("AI Ranking Error, using local fallback:", error);
    return NextResponse.json([]);
  }
}

function generateLocalRankings(destinations: any[], preferences: any) {
  return destinations.map(dest => {
    let score = 50;
    const interests = preferences.interests.map((i: string) => i.toLowerCase());
    const cat = dest.category?.toLowerCase() || "";

    if (interests.some((i: string) => cat.includes(i))) score += 30;
    if (preferences.travelerType === "family" && ["Park", "Zoo", "Dam"].includes(dest.category)) score += 10;
    if (preferences.travelerType === "adventure" && ["Waterfall", "Hill"].includes(dest.category)) score += 15;

    return {
      id: dest.id,
      matchScore: Math.min(score, 98),
      matchReason: `High resonance with your interest in ${dest.category || 'culture'}.`
    };
  })
    .sort((a: any, b: any) => b.matchScore - a.matchScore)
    .slice(0, 15);
}
