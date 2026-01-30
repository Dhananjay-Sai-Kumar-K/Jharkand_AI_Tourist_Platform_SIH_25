# Jharkhand AI Tourism Platform - Final Delivery

This project has been enhanced with SIH 2024 target features, focusing on **Intelligence, Trust, and Culture.**

## 🚀 Key Features Implemented

### 1. 🧠 Intelligence Tier: AI-Powered Trip Architect
*   **Dynamic Itinerary Generation**: Integrated Google Gemini AI to generate personalized itineraries based on traveler type, interests, and budget.
*   **Cultural Context**: The AI is programmed to prioritize tribal heritage, local festivals, and sacred sites unique to Jharkhand.
*   **Multilingual Support**: The AI handles multiple languages, providing a welcoming experience for domestic and international tourists.

### 2. 🛡️ Trust Tier: Heritage Blockchain (Simulated)
*   **Provider Verification**: A simulated blockchain ledger (`src/lib/blockchain.ts`) persists verification records for artisans and guides.
*   **Cryptographic Transparency**: Each "Blockchain Verified" provider in the Community Integration section displays a unique cryptographic hash (SHA-256), ensuring authenticity for handicrafts and services.
*   **Security for Artisans**: Protects local creators from counterfeit products by providing a digital "Stamp of Origin".

### 3. 💬 Wisdom Tier: Tribal Wisdom Chatbot
*   **Generative AI Chat**: Upgraded the chatbot to use Gemini AI for deep cultural queries.
*   **Cultural Sensitivity**: The bot understands tribal greetings and provides insights into the "Harmony with Nature" philosophy of Jharkhand's tribes.

### 4. 🗄️ Foundation: Robust Data Layer
*   **Prisma Schema**: A comprehensive database schema has been defined to handle Users, Artisans, Guides, Products, and Itineraries.
*   **Scalable Architecture**: Ready for production-grade databases (PostgreSQL/MongoDB) while currently using SQLite for local development.

## 🛠️ How to Test

1.  **Configure API Keys**: Ensure `GEMINI_API_KEY` is set in the `.env` file.
2.  **AI Planner**: Navigate to the "AI Planner" section, fill in your preferences, and watch the AI weave a journey from real Jharkhand destinations.
3.  **Community Hub**: Go to "Local Communities" to see the "Blockchain Verified" badges on master artisans like Sunita Devi.
4.  **Chat**: Click the chat icon and ask about "Sohrai Art" or "Santhal traditions" to receive AI-powered insights.

## 📁 New Files Created
*   `src/app/api/plan/route.ts`: AI Itinerary Engine
*   `src/app/api/chat/route.ts`: AI Chat Engine
*   `src/lib/blockchain.ts`: Security Ledger Simulation
*   `prisma/schema.prisma`: Full Platform Schema
