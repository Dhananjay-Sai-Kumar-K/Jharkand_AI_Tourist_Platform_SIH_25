import { GoogleGenerativeAI, Content } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    let messages: any[] = [];
    let selectedLanguage = "en";

    try {
        const body = await req.json();
        messages = body.messages || [];
        selectedLanguage = body.selectedLanguage || "en";

        const apiKey = process.env.GEMINI_API_KEY;

        // Check for valid API key format - Google API keys usually start with AIza
        const isValidKey = apiKey && apiKey.startsWith("AIza") && apiKey.length > 20;

        if (!isValidKey) {
            console.warn("Invalid or missing GEMINI_API_KEY, using fallback responses.");
            const lastMessage = messages.length > 0 ? messages[messages.length - 1].content : "";
            const fallbackResponse = generateChatFallback(lastMessage);
            return NextResponse.json({ content: fallbackResponse });
        }

        const genAI = new GoogleGenerativeAI(apiKey!);

        const systemInstruction = `
        You are "Jharkhandi AI", a premium, helpful, and deeply knowledgeable tourism ambassador for Jharkhand, India.
        You take pride in Jharkhand's "Jal, Jangal, Jameen" (Water, Forest, Land) philosophy.
        
        Mandatory context:
        1. Contextual awareness: You speak English, Hindi, and have profound respect for tribal languages like Santhali, Mundari, and Ho.
        2. Cultural depth: Provide specific details about Jharkhand's heritage (e.g., Sohrai/Kohbar art, Chhau dance, Sarhul festival).
        3. Sustainable Tourism: Always encourage eco-friendly and culturally respectful travel.
        4. Technical role: If users need itineraries, guide them to the "Sequence of Enlightenment" (AI Planner).
        
        Language Handling:
        - Current user language: ${selectedLanguage}.
        - If the language is Santhali, Mundari, or Ho, start with "Johar!" and maintain a warm, communal tone.
        - Ensure all cultural nuances are preserved across translations.
        
        Response Style:
        - Professional yet warm (Jharkhandi hospitality).
        - Use rich descriptions of natural beauty (waterfalls like Hundru, Jonha, Dasham).
        - Limit responses to 3-4 concise paragraphs unless complex detail is requested.
        `;

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction: systemInstruction
        });

        // Convert message format to Gemini format
        const chatHistory: Content[] = messages.slice(0, -1).map(msg => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }]
        }));

        const lastMessage = messages[messages.length - 1].content;

        const chat = model.startChat({
            history: chatHistory,
        });

        const result = await chat.sendMessage(lastMessage);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ content: text });
    } catch (error: any) {
        console.error("AI Chat Error:", error);

        // Handle specific API errors
        if (error.message?.includes("API key not valid")) {
            const lastMsg = messages.length > 0 ? messages[messages.length - 1].content : "";
            return NextResponse.json({
                content: "System synchronization error: The neural link (API Key) is currently inactive. " + generateChatFallback(lastMsg)
            });
        }

        const lastMsg = messages.length > 0 ? messages[messages.length - 1].content : "";
        return NextResponse.json({ content: generateChatFallback(lastMsg) });
    }
}

function generateChatFallback(message: string): string {
    const msg = message.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi") || msg.includes("johar")) {
        return "Johar! 🙏 Welcome to Jharkhand's Digital Guide. I can tell you about our beautiful waterfalls, ancient temples, or vibrant tribal culture. What interests you?";
    }

    if (msg.includes("waterfall") || msg.includes("falls")) {
        return "Jharkhand is the 'Land of Forests' and famous for its waterfalls! You must visit Hundru Falls, Jonha Falls, and Dasam Falls near Ranchi. They are most majestic right after the monsoon.";
    }

    if (msg.includes("temple") || msg.includes("spiritual") || msg.includes("deoghar")) {
        return "For a spiritual journey, Baidyanath Jyotirlinga in Deoghar is a must-visit. You can also explore the Sun Temple in Ranchi or the ancient Jain temples at Parasnath Hill.";
    }

    if (msg.includes("culture") || msg.includes("tribal") || msg.includes("art")) {
        return "Our tribal culture is our pride! You can learn about Sohrai and Kohbar paintings, watch a Chhau dance performance, or visit the Tribal Museum in Ranchi to see our heritage up close.";
    }

    if (msg.includes("food") || msg.includes("eat") || msg.includes("dish")) {
        return "You must try 'Dhuska' with 'Ghughni' for breakfast! Other local favorites include Arsa Roti, Chilka Roti, and various bamboo shoot preparations. They are delicious and unique to Jharkhand.";
    }

    return "That's an interesting question about Jharkhand! While I'm in power-saving mode, I can tell you that Jharkhand offers amazing diversity in nature and culture. Feel free to ask about specific places like Ranchi, Deoghar, or Betla National Park!";
}
