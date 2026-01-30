"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageSquare, 
  Send, 
  Mic, 
  MicOff,
  Globe,
  Users,
  Volume2,
  VolumeX,
  Bot,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  Languages,
  BookOpen,
  MapPin,
  Calendar,
  Star
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  language: string;
  timestamp: Date;
  translatedContent?: string;
  confidence?: number;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  supported: boolean;
}

interface Intent {
  name: string;
  confidence: number;
  entities: Record<string, any>;
}

const SUPPORTED_LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", supported: true },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", supported: true },
  { code: "sat", name: "Santhali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", flag: "🇮🇳", supported: true },
  { code: "unr", name: "Mundari", nativeName: "मुण्डारी", flag: "🇮🇳", supported: true },
  { code: "hoc", name: "Ho", nativeName: "हो", flag: "🇮🇳", supported: true },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩", supported: false },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳", supported: false }
];

const SAMPLE_RESPONSES = {
  en: {
    greeting: "Hello! I'm your AI tourism assistant for Jharkhand. How can I help you today?",
    weather: "The current weather in Ranchi is 28°C with partly cloudy skies. Perfect for sightseeing!",
    directions: "To reach Betla National Park from Ranchi, you can take a bus or taxi. It's approximately 156 km away and takes about 3 hours.",
    recommendations: "Based on your interests, I recommend visiting Hundru Falls for nature photography and the Tribal Research Institute for cultural experiences.",
    accommodation: "There are several eco-friendly homestays near Betla National Park that offer authentic tribal experiences."
  },
  hi: {
    greeting: "नमस्ते! मैं झारखंड के लिए आपका AI पर्यटन सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    weather: "रांची में वर्तमान मौसम 28°C है और आंशिक बादल छाए हुए हैं। घूमने के लिए बिल्कुल उपयुक्त!",
    directions: "रांची से बेतला राष्ट्रीय उद्यान पहुंचने के लिए आप बस या टैक्सी ले सकते हैं। यह लगभग 156 किमी दूर है और लगभग 3 घंटे का समय लेता है।",
    recommendations: "आपकी रुचियों के आधार पर, मैं प्रकृति फोटोग्राफी के लिए हुंड्रू फॉल और सांस्कृतिक अनुभवों के लिए ट्राइबल रिसर्च इंस्टीट्यूट जाने की सलाह देता हूं।",
    accommodation: "बेतला राष्ट्रीय उद्यान के पास कई इको-फ्रेंडली होमस्टे हैं जो प्रामाणिक आदिवासी अनुभव प्रदान करते हैं।"
  },
  sat: {
    greeting: "ᱡᱚᱦᱟᱨ! ᱤᱧ ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱞᱟᱹᱜᱤᱡ ᱟᱢᱟᱜ AI ᱧᱮᱞᱟᱹᱧ ᱥᱚᱦᱚᱭ ᱦᱚᱵᱚᱜ ᱠᱟᱱᱟ᱾ ᱛᱤᱸᱞᱟᱹᱧ ᱤᱧ ᱟᱢᱟᱜ ᱪᱮᱫ ᱦᱚᱪᱚ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ?",
    weather: "ᱨᱟᱺᱪᱤ ᱨᱮ ᱱᱤᱛᱚᱜᱟᱜ ᱦᱚᱭ ᱦᱤᱥᱤᱫ 28°C ᱢᱮᱱᱟᱜᱼᱟ ᱟᱨ ᱛᱤᱱᱟᱹᱝ ᱜᱟᱹᱰᱤ ᱜᱷᱩᱬᱤ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱧᱮᱞᱟᱹᱧ ᱞᱟᱹᱜᱤᱡ ᱫᱚᱥᱟᱨ!",
    directions: "ᱨᱟᱺᱪᱤ ᱠᱷᱚᱱ ᱵᱮᱛᱞᱟ ᱡᱟᱹᱛᱤᱭᱟᱹᱨᱤ ᱵᱟᱜᱟᱱ ᱥᱮᱴᱮᱨ ᱞᱟᱹᱜᱤᱫ, ᱟᱢ ᱵᱟᱥ ᱟᱨᱵᱟᱜᱟᱜ ᱴᱮᱠᱥᱤ ᱤᱫᱤ ᱫᱟᱲᱮᱭᱟᱢᱟ᱾ ᱱᱚᱶᱟ ᱞᱟᱜᱽᱵᱷᱟᱜ 156 ᱠᱤᱢᱤ ᱥᱟᱺᱜᱤᱧ ᱨᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱟᱨ ᱞᱟᱜᱽᱵᱷᱟᱜ 3 ᱴᱟᱲᱟᱝ ᱚᱠᱛᱚ ᱦᱤᱛᱟᱹᱞ ᱠᱟᱱᱟ᱾",
    recommendations: "ᱟᱢᱟᱜ ᱨᱩᱥᱤᱠᱚ ᱞᱮᱠᱟᱛᱮ, ᱤᱧ ᱯᱨᱟᱠᱨᱤᱛᱤ ᱯᱷᱚᱴᱚᱜᱽᱨᱟᱯᱷᱤ ᱞᱟᱹᱜᱤᱫ ᱦᱩᱸᱰᱨᱩ ᱯᱷᱚᱞ ᱟᱨ ᱥᱟᱶᱛᱟ ᱟᱱᱩᱵᱷᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱴᱨᱟᱭᱵᱟᱞ ᱨᱤᱥᱟᱨᱪ ᱤᱱᱥᱴᱤᱴᱭᱩᱴ ᱵᱟᱰᱟᱭ ᱮᱢᱟ᱾",
    accommodation: "ᱵᱮᱛᱞᱟ ᱡᱟᱹᱛᱤᱭᱟᱹᱨᱤ ᱵᱟᱜᱟᱱ ᱥᱩᱨ ᱟᱹᱰᱤ ᱜᱟᱱ ᱤᱠᱳ-ᱯᱷᱨᱮᱱᱰᱞᱤ ᱚᱲᱟᱜ ᱢᱮᱱᱟᱜᱼᱟ ᱡᱟᱦᱟᱸ ᱫᱚ ᱟᱹᱰᱤ ᱱᱟᱯᱟᱨ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱟᱱᱩᱵᱷᱚᱵ ᱮᱢᱟ᱾"
  }
};

export default function MultilingualAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);
  const [currentIntent, setCurrentIntent] = useState<Intent | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add initial greeting
    const initialMessage: Message = {
      id: "1",
      type: "assistant",
      content: SAMPLE_RESPONSES[selectedLanguage as keyof typeof SAMPLE_RESPONSES]?.greeting || "Hello! How can I help you?",
      language: selectedLanguage,
      timestamp: new Date()
    };
    setMessages([initialMessage]);
  }, [selectedLanguage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const detectLanguage = (text: string): string => {
    // Simple language detection (in real app, use proper language detection API)
    if (/[\u0900-\u097F]/.test(text)) return "hi"; // Devanagari script
    if (/[\u1C50-\u1C7F]/.test(text)) return "sat"; // Santhali script
    if (/[\u0A80-\u0AFF]/.test(text)) return "pa"; // Gurmukhi script
    return "en"; // Default to English
  };

  const getIntent = (text: string): Intent => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("weather") || lowerText.includes("मौसम") || lowerText.includes("हवा")) {
      return {
        name: "weather_inquiry",
        confidence: 0.9,
        entities: { location: "current" }
      };
    }
    
    if (lowerText.includes("direction") || lowerText.includes("how to reach") || lowerText.includes("कैसे पहुंचे")) {
      return {
        name: "direction_inquiry",
        confidence: 0.85,
        entities: { destination: "betla" }
      };
    }
    
    if (lowerText.includes("recommend") || lowerText.includes("suggest") || lowerText.includes("सलाह")) {
      return {
        name: "recommendation_request",
        confidence: 0.8,
        entities: { category: "general" }
      };
    }
    
    if (lowerText.includes("hotel") || lowerText.includes("stay") || lowerText.includes("रहना")) {
      return {
        name: "accommodation_inquiry",
        confidence: 0.75,
        entities: { type: "homestay" }
      };
    }
    
    return {
      name: "general_inquiry",
      confidence: 0.6,
      entities: {}
    };
  };

  const generateResponse = (intent: Intent, language: string): string => {
    const responses = SAMPLE_RESPONSES[language as keyof typeof SAMPLE_RESPONSES] || SAMPLE_RESPONSES.en;
    
    switch (intent.name) {
      case "weather_inquiry":
        return responses.weather;
      case "direction_inquiry":
        return responses.directions;
      case "recommendation_request":
        return responses.recommendations;
      case "accommodation_inquiry":
        return responses.accommodation;
      default:
        return responses.greeting;
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      language: selectedLanguage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsProcessing(true);

    // Simulate processing delay
    setTimeout(() => {
      const detected = detectLanguage(inputMessage);
      setDetectedLanguage(detected);
      
      const intent = getIntent(inputMessage);
      setCurrentIntent(intent);
      
      const responseContent = generateResponse(intent, selectedLanguage);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: responseContent,
        language: selectedLanguage,
        timestamp: new Date(),
        confidence: intent.confidence
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsProcessing(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real app, this would integrate with Web Speech API
  };

  const toggleSpeaking = (message: string) => {
    setIsSpeaking(!isSpeaking);
    // In a real app, this would use Web Speech API for text-to-speech
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Multilingual Conversational Assistant</h1>
        <p className="text-gray-600 mb-6">
          AI-powered tourism assistant supporting multiple languages including tribal languages
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Language Selection Panel */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600" />
                Languages
              </CardTitle>
              <CardDescription>
                Select your preferred language
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {SUPPORTED_LANGUAGES.filter(lang => lang.supported).map((language) => (
                  <Button
                    key={language.code}
                    variant={selectedLanguage === language.code ? "default" : "outline"}
                    className="w-full justify-start h-auto p-3"
                    onClick={() => setSelectedLanguage(language.code)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{language.flag}</span>
                      <div className="text-left">
                        <div className="font-medium">{language.name}</div>
                        <div className="text-xs text-gray-600">{language.nativeName}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>

              <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Tribal Languages</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">🇮🇳</span>
                    <span className="text-sm">Santhali (ᱥᱟᱱᱛᱟᱲᱤ)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">🇮🇳</span>
                    <span className="text-sm">Mundari (मुण्डारी)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">🇮🇳</span>
                    <span className="text-sm">Ho (हो)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <MapPin className="h-4 w-4 mr-2" />
                  Nearby Attractions
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Today's Events
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Star className="h-4 w-4 mr-2" />
          Top Recommendations
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Cultural Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-purple-600" />
                    AI Assistant
                  </CardTitle>
                  <CardDescription>
                    Chat in your preferred language
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {detectedLanguage && (
                    <Badge variant="outline" className="text-xs">
                      Detected: {SUPPORTED_LANGUAGES.find(l => l.code === detectedLanguage)?.flag} {detectedLanguage.toUpperCase()}
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-xs">
                    {SUPPORTED_LANGUAGES.find(l => l.code === selectedLanguage)?.flag} {selectedLanguage.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages Area */}
              <ScrollArea className="flex-1 px-4 py-2">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.type === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0">
                            {message.type === "user" ? (
                              <User className="h-4 w-4 mt-0.5" />
                            ) : (
                              <Bot className="h-4 w-4 mt-0.5" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs opacity-70">
                                {formatTime(message.timestamp)}
                              </span>
                              {message.type === "assistant" && (
                                <div className="flex items-center gap-2">
                                  {message.confidence && (
                                    <span className="text-xs opacity-70">
                                      {Math.round(message.confidence * 100)}%
                                    </span>
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0"
                                    onClick={() => toggleSpeaking(message.content)}
                                  >
                                    {isSpeaking ? (
                                      <VolumeX className="h-3 w-3" />
                                    ) : (
                                      <Volume2 className="h-3 w-3" />
                                    )}
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                        <div className="flex items-center gap-2">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                          <span className="text-sm text-gray-600">Processing...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="pr-20"
                      disabled={isProcessing}
                    />
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={toggleListening}
                      >
                        {isListening ? (
                          <MicOff className="h-4 w-4 text-red-500" />
                        ) : (
                          <Mic className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleSendMessage}
                        disabled={!inputMessage.trim() || isProcessing}
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                {currentIntent && (
                  <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                    <span className="font-medium">Intent:</span> {currentIntent.name} 
                    <span className="ml-2 text-gray-600">
                      ({Math.round(currentIntent.confidence * 100)}% confidence)
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Features Tabs */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Assistant Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="nlp" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="nlp">NLP Features</TabsTrigger>
                  <TabsTrigger value="translation">Translation</TabsTrigger>
                  <TabsTrigger value="cultural">Cultural Context</TabsTrigger>
                </TabsList>

                <TabsContent value="nlp" className="mt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Intent Recognition</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Entity Extraction</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Sentiment Analysis</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Context Understanding</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Multi-turn Dialog</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Personalization</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="translation" className="mt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Real-time Translation</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Automatic language detection</li>
                        <li>• Bidirectional translation</li>
                        <li>• Cultural context preservation</li>
                        <li>• Tribal script support</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Supported Languages</h4>
                      <div className="flex flex-wrap gap-2">
                        {SUPPORTED_LANGUAGES.filter(l => l.supported).map(lang => (
                          <Badge key={lang.code} variant="outline" className="text-xs">
                            {lang.flag} {lang.code.toUpperCase()}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="cultural" className="mt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Cultural Intelligence</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Tribal customs awareness</li>
                        <li>• Festival knowledge</li>
                        <li>• Traditional practices</li>
                        <li>• Local etiquette guidance</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Contextual Understanding</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Regional dialects</li>
                        <li>• Cultural references</li>
                        <li>• Historical context</li>
                        <li>• Local traditions</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}