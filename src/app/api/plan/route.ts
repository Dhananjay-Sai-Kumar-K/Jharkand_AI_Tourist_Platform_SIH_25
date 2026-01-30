import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let travelerType = "solo";
  let budget = "mid";
  let duration = "2days";
  let interests: string[] = [];
  let destinations: any[] = [];

  try {
    const body = await req.json();
    travelerType = body.travelerType || "solo";
    budget = body.budget || "mid";
    duration = body.duration || "2days";
    interests = body.interests || [];
    destinations = body.destinations || [];

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "" || apiKey === "your-gemini-api-key-here") {
      return NextResponse.json(generateLocalFallback(travelerType, budget, duration, interests, destinations));
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Act as a prestigious Jharkhand Travel Planner and Storyweaver. 
      Your mission is to create a deeply immersive, culturally rich, and emotionally resonant travel itinerary for Jharkhand, India.
      
      User Profile:
      - Traveler Type: ${travelerType}
      - Budget Level: ${budget}
      - Duration: ${duration}
      - Interests: ${interests?.join(", ")}
      
      Available Destinations to select from (JSON):
      ${JSON.stringify(destinations)}
      
      Creative Guidelines:
      1. STORYTELLING: Instead of just listing places, weave an "Arc of Experience". Give each day an evocative theme (e.g., "The Song of the Subarnarekha" or "Whispers of the Sacred Sal Forest").
      2. LOCAL WISDOM: Suggest interactions with specific tribal communities (Santhal, Munda, Ho, Oraon) where appropriate. Recommend local food items like Dhuska, Rugra, Arsa, or Maduwa Roti.
      3. LOGISTICS: Group locations logically by geography to minimize travel time. Start and end in major transit hubs like Ranchi, Jamshedpur, or Dhanbad.
      4. AUTHENTICITY: If interests include "crafts", mention Dokra metal casting or Sohrai painting villages specifically.
      5. CREATIVITY: Don't just stick to the top tourist spots. If the user likes "nature", suggest hidden groves or specific waterfall viewpoints.
      
      Specific Detail Requirements:
      - For each activity, specify *why* it fits the user's personality.
      - "localTip" should feel like inside knowledge from a village elder.
      - Total cost should be a realistic range in INR based on the ${budget} budget.
      
      Output Format (STRICT JSON ONLY):
      {
        "title": "A captivating title for the journey",
        "intro": "An inspiring 2-sentence hook",
        "days": [
          {
            "day": 1,
            "theme": "Atmospheric theme for the day",
            "city": "Primary city/region",
            "activities": [
              { 
                "name": "Location Name", 
                "time": "e.g. Early Morning", 
                "description": "Rich description with emotional appeal",
                "culturalSignificance": "Brief note on why this place matters to Jharkhand"
              }
            ],
            "mealRecommendation": {
              "breakfast": "Item + Shop/Area",
              "lunch": "Specialty",
              "dinner": "Ambiance"
            },
            "localTip": "Genuine local insight"
          }
        ],
        "totalEstimatedCost": "Total range in INR",
        "highlights": ["highlight 1", "highlight 2", "highlight 3"],
        "culturalClosing": "A final poetic thought to leave with the traveler"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const itinerary = JSON.parse(jsonString);

    return NextResponse.json(itinerary);
  } catch (error) {
    console.error("AI Planning Error, falling back to local logic:", error);
    return NextResponse.json(generateLocalFallback(
      travelerType,
      budget,
      duration,
      interests,
      destinations
    ));
  }
}

function generateLocalFallback(travelerType: string, budget: string, duration: string, interests: string[], destinations: any[]) {
  const daysMap: { [key: string]: number } = { "1day": 1, "2days": 2, "week": 5, "extended": 7 };
  const numDays = daysMap[duration] || 2;

  const themes = [
    "Whispers of the Eternal Forest",
    "Echoes of Tribal Ancestors",
    "Cascades of the Sacred Heartland",
    "The Path of Ancient Temples",
    "Rhythms of the Damodar Valley"
  ];

  const filtered = destinations.filter(d =>
    interests.some(i => d.category?.toLowerCase().includes(i.toLowerCase())) ||
    interests.includes("culture")
  );

  const fallbackDestinations = filtered.length > 0 ? filtered : destinations;

  const days: any[] = [];
  for (let i = 1; i <= numDays; i++) {
    const dailyDest: any = fallbackDestinations[(i - 1) % fallbackDestinations.length];
    days.push({
      day: i,
      theme: themes[(i - 1) % themes.length],
      city: dailyDest.city || "Ranchi",
      activities: [
        {
          name: dailyDest.name,
          time: "Dawn Harmony",
          description: `Engage with the pristine energy of ${dailyDest.name}. This ${dailyDest.category} site is a testament to the untamed beauty of Jharkhand.`,
          culturalSignificance: "A localized node of deep spiritual and natural resonance."
        },
        {
          name: "Sohrai Art Village",
          time: "Golden Hour",
          description: "Witness the tribal women painting murals of forest life on mud walls.",
          culturalSignificance: "Preserving the visual language of the Hazaribagh region."
        }
      ],
      mealRecommendation: {
        breakfast: "Dhuska with Ghugni",
        lunch: "Traditional Thali with Leafy Greens",
        dinner: "Slow-cooked Dehati Chicken"
      },
      localTip: "Respect the village protocols and always ask for permission before documenting sacred groves."
    });
  }

  return {
    title: `The ${travelerType.charAt(0).toUpperCase() + travelerType.slice(1)}'s Sacred Passage`,
    description: "An offline-optimized cultural odyssey through the hidden soul of Jharkhand.",
    days,
    totalEstimatedCost: budget === "luxury" ? "₹18,000 - ₹30,000" : "₹6,000 - ₹12,000",
    highlights: ["Ancient Mural Sites", "Untouched Wilderness", "Sacred Tribal Rituals"],
    culturalClosing: "May the spirits of the forest guide your steps long after the journey ends."
  };
}
