"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  Send,
  X,
  Minimize2,
  Maximize2,
  Globe,
  Bot,
  User,
  Clock
} from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  language: string;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "san", name: "Santhali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", flag: "🇮🇳" },
  { code: "mun", name: "Mundari", nativeName: "मुण्डारी", flag: "🇮🇳" },
  { code: "ho", name: "Ho", nativeName: "ହୋ", flag: "🇮🇳" }
];

const translations = {
  en: {
    welcome: "Welcome to Jharkhand Tourism! 🌿",
    subtitle: "I'm here to help you plan your perfect trip to Jharkhand. Ask me anything about destinations, culture, travel tips, or local traditions!",
    placeholder: "Type your message...",
    send: "Send",
    language: "Language",
    typing: "Bot is typing...",
    error: "Sorry, I encountered an error. Please try again.",
    quickActions: {
      destinations: "Popular Destinations",
      culture: "Culture & Heritage",
      planning: "Trip Planning",
      help: "Help & Support"
    },
    responses: {
      destinations: "Jharkhand has amazing destinations like Ranchi, Jamshedpur, Deoghar, Betla National Park, and many waterfalls, temples, and cultural sites. What interests you most?",
      culture: "Jharkhand is rich in tribal culture with Santhals, Mundas, Hos, and other indigenous communities. We have vibrant festivals, traditional arts, and unique cultural practices.",
      planning: "I can help you plan your trip! Use our AI Planner to create a personalized itinerary based on your preferences, budget, and group size.",
      help: "I can help you with: destination information, cultural insights, travel planning, local customs, festival dates, and accommodation suggestions. What do you need help with?"
    }
  },
  hi: {
    welcome: "झारखंड पर्यटन में आपका स्वागत है! 🌿",
    subtitle: "मैं आपके झारखंड यात्रा की योजना बनाने में मदद करने के लिए यहाँ हूँ। मुझसे गंतव्य, संस्कृति, यात्रा युक्तियों, या स्थानीय परंपराओं के बारे में कुछ भी पूछें!",
    placeholder: "अपना संदेश टाइप करें...",
    send: "भेजें",
    language: "भाषा",
    typing: "बॉट टाइप कर रहा है...",
    error: "क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुन: प्रयास करें।",
    quickActions: {
      destinations: "लोकप्रिय गंतव्य",
      culture: "संस्कृति और विरासत",
      planning: "यात्रा योजना",
      help: "सहायता और समर्थन"
    },
    responses: {
      destinations: "झारखंड में रांची, जमशेदपुर, देवघर, बेतला राष्ट्रीय उद्यान और कई झरने, मंदिर और सांस्कृतिक स्थल जैसे अद्भुत गंतव्य हैं। आपको सबसे ज्यादा क्या रुचिकर है?",
      culture: "झारखंड सांथल, मुंडा, हो और अन्य आदिवासी समुदायों के साथ जनजातीय संस्कृति में समृद्ध है। हमारे पास जीवंत त्योहार, पारंपरिक कला और अद्वितीय सांस्कृतिक प्रथाएं हैं।",
      planning: "मैं आपकी यात्रा की योजना बनाने में मदद कर सकता हूँ! हमारे AI प्लानर का उपयोग आपकी पसंद, बजट और समूह आकार के आधार पर एक व्यक्तिगत यात्रा कार्यक्रम बनाने के लिए करें।",
      help: "मैं आपकी मदद कर सकता हूँ: गंतव्य जानकारी, सांस्कृतिक अंतर्दृष्टि, यात्रा योजना, स्थानीय रीति-रिवाज, त्योहार की तारीखें, और आवास सुझाव। आपको किस मदद की आवश्यकता है?"
    }
  },
  san: {
    welcome: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱯᱚᱨᱭᱚᱴᱚᱱ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱜᱤᱧ! 🌿",
    subtitle: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱟᱨᱟ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱨᱤ ᱫᱟᱱ ᱵᱮᱱᱟᱣ ᱨᱮ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱱᱚᱰᱮ ᱢᱮᱱᱟᱹᱧ᱾ ᱟᱢ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱥᱮᱫᱽᱨᱟ, ᱟᱨ ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ ᱠᱚ ᱵᱟᱵᱮᱨ ᱵᱤᱱᱤ ᱠᱚ ᱵᱟᱰᱶᱮ ᱢᱮ᱾",
    placeholder: "ᱟᱢᱟᱜ ᱠᱟᱛᱷᱟᱭ ᱚᱞ ᱢᱮ...",
    send: "ᱵᱷᱮᱡᱟᱣ ᱢᱮ",
    language: "ᱯᱟᱹᱨᱥᱤ",
    typing: "ᱵᱚᱴ ᱚᱞ ᱠᱟᱱᱟᱭ...",
    error: "ᱢᱟᱯᱷᱤ ᱠᱚᱨᱟᱣ ᱢᱮ, ᱤᱧ ᱢᱤᱫ ᱵᱷᱩᱞ ᱧᱟᱢ ᱞᱮᱫᱟᱹᱧ᱾ ᱫᱩᱦᱲᱟᱹ ᱠᱩᱨᱩᱢ ᱢᱮ᱾",
    quickActions: {
      destinations: "ᱱᱟᱯᱟᱨ ᱡᱟᱭᱜᱟ",
      culture: "ᱞᱟᱹᱭᱠᱟᱭ ᱟᱨ ᱟᱹᱨᱤ",
      planning: "ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ",
      help: "ᱜᱚᱲᱟ ᱟᱨ ᱥᱚᱦᱚᱨᱟ"
    },
    responses: {
      destinations: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱨᱮ ᱨᱟᱺᱪᱤ, ᱡᱟᱢᱥᱮᱫᱽᱯᱩᱨ, ᱫᱮᱵᱽᱜᱷᱚᱨ, ᱵᱮᱛᱞᱟ ᱡᱟᱹᱛᱤᱭᱟᱹ ᱵᱟᱜᱽᱱᱟ, ᱟᱨ ᱟᱹᱰᱤ ᱞᱮᱠᱟᱱ ᱡᱷᱟᱹᱨᱱᱟ, ᱢᱚᱱᱫᱤᱨ ᱟᱨ ᱞᱟᱹᱭᱠᱟᱭ ᱡᱟᱭᱜᱟ ᱠᱚ ᱢᱮᱱᱟ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱠᱚᱛᱮ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱢ ᱟᱠᱟᱢ?",
      culture: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱚ ᱥᱟᱱᱛᱟᱲ, ᱢᱩᱸᱰᱟᱹ, ᱦᱳ ᱟᱨ ᱮᱴᱟᱜ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱦᱚᱲ ᱠᱚ ᱥᱟᱶ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱨᱮ ᱥᱟᱹᱨᱤ ᱜᱮᱭᱟ᱾ ᱟᱵᱚ ᱫᱚ ᱡᱤᱣᱚᱱᱛᱚᱨ ᱯᱚᱨᱚᱵ, ᱢᱟᱲᱟᱝ ᱠᱟᱹᱢᱤ ᱟᱨ ᱟᱹᱨᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱢᱮᱱᱟ᱾",
      planning: "ᱤᱧ ᱟᱢᱟᱜ ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ ᱨᱮ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ! ᱟᱢᱟᱜ ᱠᱩᱥᱤᱠ, ᱵᱟᱡᱮᱴ ᱟᱨ ᱜᱟᱶ ᱢᱟᱲᱟ ᱞᱮᱠᱟᱛᱮ ᱟᱢᱟᱜ ᱵᱮᱱᱟᱣ ᱟᱠᱟᱱ ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ ᱞᱟᱹᱜᱤᱱ ᱟᱵᱚᱣᱟᱜ AI ᱯᱞᱟᱱᱚᱨ ᱵᱮᱵᱷᱟᱨ ᱢᱮ᱾",
      help: "ᱤᱧ ᱟᱢᱟᱜ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ: ᱡᱟᱭᱜᱟ ᱵᱤᱵᱨᱚᱱ, ᱞᱟᱹᱭᱠᱟᱭ ᱵᱟᱛᱚᱱ, ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ, ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ, ᱯᱚᱨᱚᱵ ᱢᱤᱛᱤ, ᱟᱨ ᱛᱟᱦᱮᱸᱱ ᱨᱮᱱᱟᱜ ᱵᱟᱪᱷᱟᱣ ᱠᱚ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱠᱩᱥᱤᱠᱚ ᱠᱟᱱᱟᱢ?"
    }
  },
  mun: {
    welcome: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱯᱚᱨᱭᱚᱴᱚᱱ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱜᱤᱧ! 🌿",
    subtitle: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱟᱨᱟ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱨᱤ ᱫᱟᱱ ᱵᱮᱱᱟᱣ ᱨᱮ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱱᱚᱰᱮ ᱢᱮᱱᱟᱹᱧ᱾ ᱟᱢ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱥᱮᱫᱽᱨᱟ, ᱟᱨ ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ ᱠᱚ ᱵᱟᱵᱮᱨ ᱵᱤᱱᱤ ᱠᱚ ᱵᱟᱰᱶᱮ ᱢᱮ᱾",
    placeholder: "ᱟᱢᱟᱜ ᱠᱟᱛᱷᱟᱭ ᱚᱞ ᱢᱮ...",
    send: "ᱵᱷᱮᱡᱟᱣ ᱢᱮ",
    language: "ᱯᱟᱹᱨᱥᱤ",
    typing: "ᱵᱚᱴ ᱚᱞ ᱠᱟᱱᱟᱭ...",
    error: "ᱢᱟᱯᱷᱤ ᱠᱚᱨᱟᱣ ᱢᱮ, ᱤᱧ ᱢᱤᱫ ᱵᱷᱩᱞ ᱧᱟᱢ ᱞᱮᱫᱟᱹᱧ᱾ ᱫᱩᱦᱲᱟᱹ ᱠᱩᱨᱩᱢ ᱢᱮ᱾",
    quickActions: {
      destinations: "ᱱᱟᱯᱟᱨ ᱡᱟᱭᱜᱟ",
      culture: "ᱞᱟᱹᱭᱠᱟᱭ ᱟᱨ ᱟᱹᱨᱤ",
      planning: "ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ",
      help: "ᱜᱚᱲᱟ ᱟᱨ ᱥᱚᱦᱚᱨᱟ"
    },
    responses: {
      destinations: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱨᱮ ᱨᱟᱺᱪᱤ, ᱡᱟᱢᱥᱮᱫᱽᱯᱩᱨ, ᱫᱮᱵᱽᱜᱷᱚᱨ, ᱵᱮᱛᱞᱟ ᱡᱟᱹᱛᱤᱭᱟᱹ ᱵᱟᱜᱽᱱᱟ, ᱟᱨ ᱟᱹᱰᱤ ᱞᱮᱠᱟᱱ ᱡᱷᱟᱹᱨᱱᱟ, ᱢᱚᱱᱫᱤᱨ ᱟᱨ ᱞᱟᱹᱭᱠᱟᱭ ᱡᱟᱭᱜᱟ ᱠᱚ ᱢᱮᱱᱟ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱠᱚᱛᱮ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱢ ᱟᱠᱟᱢ?",
      culture: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱚ ᱥᱟᱱᱛᱟᱲ, ᱢᱩᱸᱰᱟᱹ, ᱦᱳ ᱟᱨ ᱮᱴᱟᱜ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱦᱚᱲ ᱠᱚ ᱥᱟᱶ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱨᱮ ᱥᱟᱹᱨᱤ ᱜᱮᱭᱟ᱾ ᱟᱵᱚ ᱫᱚ ᱡᱤᱣᱚᱱᱛᱚᱨ ᱯᱚᱨᱚᱵ, ᱢᱟᱲᱟᱝ ᱠᱟᱹᱢᱤ ᱟᱨ ᱟᱹᱨᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱢᱮᱱᱟ᱾",
      planning: "ᱤᱧ ᱟᱢᱟᱜ ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ ᱨᱮ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ! ᱟᱢᱟᱜ ᱠᱩᱥᱤᱠ, ᱵᱟᱡᱮᱴ ᱟᱨ ᱜᱟᱶ ᱢᱟᱲᱟ ᱞᱮᱠᱟᱛᱮ ᱟᱢᱟᱜ ᱵᱮᱱᱟᱣ ᱟᱠᱟᱱ ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ ᱞᱟᱹᱜᱤᱱ ᱟᱵᱚᱣᱟᱜ AI ᱯᱞᱟᱱᱚᱨ ᱵᱮᱵᱷᱟᱨ ᱢᱮ᱾",
      help: "ᱤᱧ ᱟᱢᱟᱜ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ: ᱡᱟᱭᱜᱟ ᱵᱤᱵᱨᱚᱱ, ᱞᱟᱹᱭᱠᱟᱭ ᱵᱟᱛᱚᱱ, ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ, ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ, ᱯᱚᱨᱚᱵ ᱢᱤᱛᱤ, ᱟᱨ ᱛᱟᱦᱮᱸᱱ ᱨᱮᱱᱟᱜ ᱵᱟᱪᱷᱟᱣ ᱠᱚ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱠᱩᱥᱤᱠᱚ ᱠᱟᱱᱟᱢ?"
    }
  },
  ho: {
    welcome: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱯᱚᱨᱭᱚᱴᱚᱱ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱜᱤᱧ! 🌿",
    subtitle: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱟᱨᱟ ᱨᱮ ᱟᱢᱟᱜ ᱥᱟᱹᱨᱤ ᱫᱟᱱ ᱵᱮᱱᱟᱣ ᱨᱮ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱱᱚᱰᱮ ᱢᱮᱱᱟᱹᱧ᱾ ᱟᱢ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱥᱮᱫᱽᱨᱟ, ᱟᱨ ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ ᱠᱚ ᱵᱟᱵᱮᱨ ᱵᱤᱱᱤ ᱠᱚ ᱵᱟᱰᱶᱮ ᱢᱮ᱾",
    placeholder: "ᱟᱢᱟᱜ ᱠᱟᱛᱷᱟᱭ ᱚᱞ ᱢᱮ...",
    send: "ᱵᱷᱮᱡᱟᱣ ᱢᱮ",
    language: "ᱯᱟᱹᱨᱥᱤ",
    typing: "ᱵᱚᱴ ᱚᱞ ᱠᱟᱱᱟᱭ...",
    error: "ᱢᱟᱯᱷᱤ ᱠᱚᱨᱟᱣ ᱢᱮ, ᱤᱧ ᱢᱤᱫ ᱵᱷᱩᱞ ᱧᱟᱢ ᱞᱮᱫᱟᱹᱧ᱾ ᱫᱩᱦᱲᱟᱹ ᱠᱩᱨᱩᱢ ᱢᱮ᱾",
    quickActions: {
      destinations: "ᱱᱟᱯᱟᱨ ᱡᱟᱭᱜᱟ",
      culture: "ᱞᱟᱹᱭᱠᱟᱭ ᱟᱨ ᱟᱹᱨᱤ",
      planning: "ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ",
      help: "ᱜᱚᱲᱟ ᱟᱨ ᱥᱚᱦᱚᱨᱟ"
    },
    responses: {
      destinations: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱨᱮ ᱨᱟᱺᱪᱤ, ᱡᱟᱢᱥᱮᱫᱽᱯᱩᱨ, ᱫᱮᱵᱽᱜᱷᱚᱨ, ᱵᱮᱛᱞᱟ ᱡᱟᱹᱛᱤᱭᱟᱹ ᱵᱟᱜᱽᱱᱟ, ᱟᱨ ᱟᱹᱰᱤ ᱞᱮᱠᱟᱱ ᱡᱷᱟᱹᱨᱱᱟ, ᱢᱚᱱᱫᱤᱨ ᱟᱨ ᱞᱟᱹᱭᱠᱟᱭ ᱡᱟᱭᱜᱟ ᱠᱚ ᱢᱮᱱᱟ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱠᱚᱛᱮ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱢ ᱟᱠᱟᱢ?",
      culture: "ᱡᱷᱟᱲᱠᱷᱚᱬ ᱫᱚ ᱥᱟᱱᱛᱟᱲ, ᱢᱩᱸᱰᱟᱹ, ᱦᱳ ᱟᱨ ᱮᱴᱟᱜ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱦᱚᱲ ᱠᱚ ᱥᱟᱶ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱨᱮ ᱥᱟᱹᱨᱤ ᱜᱮᱭᱟ᱾ ᱟᱵᱚ ᱫᱚ ᱡᱤᱣᱚᱱᱛᱚᱨ ᱯᱚᱨᱚᱵ, ᱢᱟᱲᱟᱝ ᱠᱟᱹᱢᱤ ᱟᱨ ᱟᱹᱨᱤ ᱞᱟᱹᱭᱠᱟᱭ ᱢᱮᱱᱟ᱾",
      planning: "ᱤᱧ ᱟᱢᱟᱜ ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ ᱨᱮ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ! ᱟᱢᱟᱜ ᱠᱩᱥᱤᱠ, ᱵᱟᱡᱮᱴ ᱟᱨ ᱜᱟᱶ ᱢᱟᱲᱟ ᱞᱮᱠᱟᱛᱮ ᱟᱢᱟᱜ ᱵᱮᱱᱟᱣ ᱟᱠᱟᱱ ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ ᱞᱟᱹᱜᱤᱱ ᱟᱵᱚᱣᱟᱜ AI ᱯᱞᱟᱱᱚᱨ ᱵᱮᱵᱷᱟᱨ ᱢᱮ᱾",
      help: "ᱤᱧ ᱟᱢᱟᱜ ᱜᱚᱲᱟ ᱫᱟᱲᱮᱭᱟᱹᱧ: ᱡᱟᱭᱜᱟ ᱵᱤᱵᱨᱚᱱ, ᱞᱟᱹᱭᱠᱟᱭ ᱵᱟᱛᱚᱱ, ᱫᱟᱨᱟ ᱨᱮᱱᱟᱜ ᱠᱟᱹᱢᱤ, ᱞᱚᱠᱟᱞ ᱟᱹᱨᱤ, ᱯᱚᱨᱚᱵ ᱢᱤᱛᱤ, ᱟᱨ ᱛᱟᱦᱮᱸᱱ ᱨᱮᱱᱟᱜ ᱵᱟᱪᱷᱟᱣ ᱠᱚ᱾ ᱟᱢ ᱡᱟᱦᱟᱸᱭ ᱜᱚᱲᱟ ᱞᱟᱹᱜᱤᱱ ᱠᱩᱥᱤᱠᱚ ᱠᱟᱱᱟᱢ?"
    }
  }
};

interface TourismChatbotProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function TourismChatbot({ isOpen = false, onClose }: TourismChatbotProps) {
  const [currentLanguage, setCurrentLanguage] = useState<string>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLanguage as keyof typeof translations];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add welcome message
      const welcomeMessage: Message = {
        id: "1",
        text: t.welcome,
        sender: "bot",
        timestamp: new Date(),
        language: currentLanguage
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length, t.welcome, currentLanguage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLanguageChange = (langCode: string) => {
    setCurrentLanguage(langCode);

    // Update existing messages to new language
    if (messages.length > 0) {
      const updatedMessages = messages.map(msg => ({
        ...msg,
        language: langCode
      }));
      setMessages(updatedMessages);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
      timestamp: new Date(),
      language: currentLanguage
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputMessage("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.sender === "bot" ? "assistant" : "user", content: m.text })),
          selectedLanguage: currentLanguage
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.content,
        sender: "bot",
        timestamp: new Date(),
        language: currentLanguage
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: t.error,
        sender: "bot",
        timestamp: new Date(),
        language: currentLanguage
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const generateBotResponse = (message: string, language: string): string => {
    const lowerMessage = message.toLowerCase();
    const responses = translations[language as keyof typeof translations].responses;

    // Simple keyword-based response generation
    if (lowerMessage.includes("destination") || lowerMessage.includes("place") || lowerMessage.includes("visit")) {
      return responses.destinations;
    } else if (lowerMessage.includes("culture") || lowerMessage.includes("heritage") || lowerMessage.includes("tradition")) {
      return responses.culture;
    } else if (lowerMessage.includes("plan") || lowerMessage.includes("itinerary") || lowerMessage.includes("trip")) {
      return responses.planning;
    } else if (lowerMessage.includes("help") || lowerMessage.includes("support") || lowerMessage.includes("assist")) {
      return responses.help;
    } else {
      // Default response based on language
      const defaultResponses = {
        en: "I'd be happy to help you with information about Jharkhand! Could you tell me more about what you're interested in - destinations, culture, trip planning, or something else?",
        hi: "मैं झारखंड के बारे में जानकारी देकर खुश होऊंगा! क्या आप मुझे बता सकते हैं कि आप किसमें रुचि रखते हैं - गंतव्य, संस्कृति, यात्रा योजना, या कुछ और?",
        san: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱵᱟᱵᱮᱨ ᱨᱮ ᱵᱤᱵᱨᱚᱱ ᱮᱢ ᱠᱟᱛᱮ ᱤᱧ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱜᱮᱭᱟ! ᱟᱢ ᱤᱧᱟᱜ ᱥᱟᱱᱟᱢ ᱠᱩᱥᱤᱠ ᱵᱟᱵᱚᱲᱟᱭ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ, ᱟᱨᱵᱟᱝ ᱮᱴᱟᱜ ᱠᱚ?",
        mun: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱵᱟᱵᱮᱨ ᱨᱮ ᱵᱤᱵᱨᱚᱱ ᱮᱢ ᱠᱟᱛᱮ ᱤᱧ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱜᱮᱭᱟ! ᱟᱢ ᱤᱧᱟᱜ ᱥᱟᱱᱟᱢ ᱠᱩᱥᱤᱠ ᱵᱟᱵᱚᱲᱟᱭ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ, ᱟᱨᱵᱟᱝ ᱮᱴᱟᱜ ᱠᱚ?",
        ho: "ᱟᱢ ᱡᱷᱟᱲᱠᱷᱚᱬ ᱵᱟᱵᱮᱨ ᱨᱮ ᱵᱤᱵᱨᱚᱱ ᱮᱢ ᱠᱟᱛᱮ ᱤᱧ ᱨᱟᱹᱥᱠᱟᱹᱣ ᱮᱜᱮᱭᱟ! ᱟᱢ ᱤᱧᱟᱜ ᱥᱟᱱᱟᱢ ᱠᱩᱥᱤᱠ ᱵᱟᱵᱚᱲᱟᱭ ᱫᱟᱨᱟ, ᱞᱟᱹᱭᱠᱟᱭ, ᱫᱟᱨᱟ ᱠᱟᱹᱢᱤ, ᱟᱨᱵᱟᱝ ᱮᱴᱟᱜ ᱠᱚ?"
      };
      return defaultResponses[language as keyof typeof defaultResponses] || defaultResponses.en;
    }
  };

  const handleQuickAction = (actionKey: string) => {
    const actionLabel = t.quickActions[actionKey as keyof typeof t.quickActions];
    handleSendMessage(`Tell me about ${actionLabel} in Jharkhand.`);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onClose}
        className="fixed bottom-6 right-6 z-50 rounded-full w-16 h-16 p-0 shadow-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 transform hover:scale-110 transition-all duration-200 border-2 border-white/30 backdrop-blur-sm"
      >
        <MessageSquare className="w-7 h-7 text-white" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-full">
      <Card className="shadow-2xl border-0 overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-4 relative overflow-hidden">
          {/* Cultural pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 left-2 w-8 h-8 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-2 right-2 w-6 h-6 border-2 border-white rotate-45"></div>
          </div>

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">Tribal Wisdom Guide</CardTitle>
                <p className="text-xs text-amber-100">Your cultural companion</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 backdrop-blur-sm"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20 backdrop-blur-sm"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          {!isMinimized && (
            <div className="relative mt-3">
              <p className="text-sm text-amber-100 leading-relaxed">{t.subtitle}</p>
              <div className="mt-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-200" />
                <select
                  value={currentLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="bg-white/20 border border-white/30 rounded-lg px-3 py-1.5 text-sm text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-4 h-96 flex flex-col bg-gradient-to-b from-amber-50 to-orange-50">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 backdrop-blur-md ${message.sender === "user"
                      ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-xl rounded-tr-none"
                      : "bg-white/90 border border-amber-200 text-gray-800 shadow-lg rounded-tl-none"
                      }`}
                  >
                    <div className="flex items-start gap-3">
                      {message.sender === "bot" && (
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        {message.sender === "bot" ? (
                          <div className="prose prose-sm prose-amber max-w-none dark:prose-invert">
                            <ReactMarkdown
                              components={{
                                p: ({ children }) => <p className="mb-2 last:mb-0 text-sm leading-relaxed">{children}</p>,
                                ul: ({ children }) => <ul className="list-disc ml-4 mb-2 space-y-1">{children}</ul>,
                                ol: ({ children }) => <ol className="list-decimal ml-4 mb-2 space-y-1">{children}</ol>,
                                li: ({ children }) => <li className="text-sm">{children}</li>,
                                h1: ({ children }) => <h1 className="text-base font-black uppercase tracking-tight mb-2 text-amber-800">{children}</h1>,
                                h2: ({ children }) => <h2 className="text-sm font-black uppercase tracking-wide mb-1 text-amber-700">{children}</h2>,
                                h3: ({ children }) => <h3 className="text-xs font-black uppercase tracking-wider mb-1 text-amber-600">{children}</h3>,
                                strong: ({ children }) => <strong className="font-black text-amber-900">{children}</strong>,
                                code: ({ children }) => <code className="bg-amber-100 px-1 rounded text-xs font-mono text-amber-800">{children}</code>
                              }}
                            >
                              {message.text}
                            </ReactMarkdown>
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed break-words font-medium">{message.text}</p>
                        )}
                        <p className={`text-[10px] uppercase tracking-widest font-bold mt-2 flex items-center gap-1 ${message.sender === 'user' ? 'text-white/50' : 'text-amber-900/40'}`}>
                          <Clock className="w-3 h-3" />
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/60 backdrop-blur-sm border border-amber-100 text-gray-800 rounded-2xl rounded-tl-none p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-bounce"></span>
                      </div>
                      <p className="text-xs font-black uppercase tracking-widest text-amber-900/40">{t.typing}</p>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {Object.entries(t.quickActions).map(([key, label]) => (
                  <Badge
                    key={key}
                    variant="outline"
                    className="cursor-pointer hover:bg-gray-100 text-xs"
                    onClick={() => handleQuickAction(key as keyof typeof t.quickActions)}
                  >
                    {label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={t.placeholder}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSendMessage(inputMessage);
                  }
                }}
                className="flex-1"
              />
              <Button
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-green-600 hover:bg-green-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}