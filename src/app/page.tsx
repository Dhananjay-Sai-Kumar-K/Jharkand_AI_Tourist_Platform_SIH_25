"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import {
  MapPin,
  Users,
  Leaf,
  Calendar,
  Star,
  TrendingUp,
  MessageSquare,
  Globe,
  Heart,
  Zap,
  Shield,
  BarChart3,
  Mountain,
  Waves,
  Building,
  Camera,
  TreePine,
  Sparkles,
  Compass,
  Flame,
  Wind,
  Sun,
  Moon,
  Drum,
  PaintBucket,
  Target,
  Award,
  Clock,
  DollarSign,
  CheckCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import TourismChatbot from "@/components/tourism-chatbot";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Enhanced features with emotional storytelling
  const experiences = [
    {
      icon: <Mountain className="h-8 w-8" />,
      title: "Tribal Heartlands",
      description: "Walk through ancient villages where Santhali songs echo through the hills",
      gradient: "from-orange-400 to-red-500",
      stat: "32+ Tribal Communities"
    },
    {
      icon: <Waves className="h-8 w-8" />,
      title: "Sacred Waterfalls",
      description: "Feel the mist of Lodh Falls, where nature's power meets spiritual tranquility",
      gradient: "from-blue-400 to-cyan-500",
      stat: "15+ Hidden Waterfalls"
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Living Heritage",
      description: "Touch the weathered stones of temples that have witnessed centuries of devotion",
      gradient: "from-purple-400 to-pink-500",
      stat: "48+ Heritage Sites"
    },
    {
      icon: <TreePine className="h-8 w-8" />,
      title: "Wild Forests",
      description: "Track the majestic elephant through Dalma's whispering bamboo groves",
      gradient: "from-green-400 to-emerald-500",
      stat: "12+ Wildlife Sanctuaries"
    },
    {
      icon: <Drum className="h-8 w-8" />,
      title: "Rhythms of Jharkhand",
      description: "Dance to the beat of tribal drums under a canopy of stars",
      gradient: "from-yellow-400 to-orange-500",
      stat: "25+ Cultural Experiences"
    },
    {
      icon: <PaintBucket className="h-8 w-8" />,
      title: "Artisan Stories",
      description: "Watch skilled hands craft dokra art, carrying forward ancient traditions",
      gradient: "from-indigo-400 to-purple-500",
      stat: "200+ Local Artisans"
    }
  ];

  // Animated stats with cultural significance
  const culturalStats = [
    {
      label: "Sacred Groves",
      value: "84",
      icon: <TreePine className="h-6 w-6" />,
      color: "text-green-600",
      bg: "bg-green-50",
      description: "Ancient forest preserves"
    },
    {
      label: "Festivals",
      value: "127",
      icon: <Calendar className="h-6 w-6" />,
      color: "text-orange-600",
      bg: "bg-orange-50",
      description: "Cultural celebrations yearly"
    },
    {
      label: "Tribal Languages",
      value: "9",
      icon: <MessageSquare className="h-6 w-6" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      description: "Living linguistic heritage"
    },
    {
      label: "Art Forms",
      value: "43",
      icon: <PaintBucket className="h-6 w-6" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      description: "Traditional crafts & arts"
    }
  ];

  // Scroll progress effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section with Cultural Storytelling */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            {/* Cultural Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-orange-200">
              <Sparkles className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">The Land of Forests & Festivals</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-gray-900">Where Ancient</span>
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                Tribal Hearts Beat
              </span>
              <br />
              <span className="text-gray-900">in Harmony</span>
            </h1>

            {/* Emotional Subtitle */}
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
              Discover Jharkhand — where every waterfall whispers ancient stories,
              every forest path holds tribal wisdom, and every sunset paints the sky
              in colors of celebration.
            </p>

            {/* Interactive CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/ai-planner">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 
                             text-white font-semibold px-8 py-4 text-lg rounded-full shadow-lg 
                             hover:shadow-xl transform hover:scale-105 transition-all duration-200
                             border-2 border-white/20"
                >
                  <Compass className="h-5 w-5 mr-2" />
                  Begin Your Journey
                </Button>
              </Link>
              <Link href="/community">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 
                             font-semibold px-8 py-4 text-lg rounded-full shadow-md 
                             hover:shadow-lg transform hover:scale-105 transition-all duration-200
                             border-2 border-orange-200 hover:border-orange-300"
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Meet Our People
                </Button>
              </Link>
            </div>

            {/* Cultural Elements */}
            <div className="mt-12 flex justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🌾</div>
                <div className="text-sm text-gray-600">Harvest Festivals</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🥁</div>
                <div className="text-sm text-gray-600">Tribal Drums</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🎭</div>
                <div className="text-sm text-gray-600">Traditional Dance</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🏺</div>
                <div className="text-sm text-gray-600">Ancient Crafts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cultural Stats Section with Animation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Living Heritage in Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every number tells a story of resilience, culture, and natural beauty
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {culturalStats.map((stat, index) => (
            <Card
              key={index}
              className={`${stat.bg} border-0 shadow-lg hover:shadow-xl transform hover:scale-105 
                         transition-all duration-300 cursor-pointer group`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <CardContent className="p-6 text-center">
                <div className={`${stat.color} mb-4 transform transition-transform duration-300 group-hover:scale-110`}>
                  {stat.icon}
                </div>
                <div className={`text-4xl font-bold mb-2 ${stat.color} transition-all duration-300`}>
                  {hoveredCard === index ? stat.value + "+" : stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Experiences Section with Gradient Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Experiences That Touch Your Soul
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each journey is a story waiting to be written in the heart of India
          </p>
        </div>

        {/* Enhanced Interactive Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-white/80 backdrop-blur-sm p-1 rounded-xl shadow-lg border border-orange-200">
            {[
              { value: "overview", label: "Discover", icon: <Compass className="h-4 w-4" /> },
              { value: "planner", label: "Plan", icon: <Target className="h-4 w-4" /> },
              { value: "community", label: "People", icon: <Users className="h-4 w-4" /> },
              { value: "eco", label: "Nature", icon: <Leaf className="h-4 w-4" /> },
              { value: "culture", label: "Culture", icon: <Drum className="h-4 w-4" /> },
              { value: "analytics", label: "Insights", icon: <BarChart3 className="h-4 w-4" /> }
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className={`flex items-center gap-2 py-3 px-4 rounded-lg transition-all duration-200
                          ${activeTab === tab.value
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'}`}
              >
                {tab.icon}
                <span className="font-medium">{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview" className="mt-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.map((experience, index) => (
                <Card
                  key={index}
                  className={`group overflow-hidden bg-white border-0 shadow-xl hover:shadow-2xl 
                             transform hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
                >
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${experience.gradient}`}></div>

                  <CardHeader className="pb-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${experience.gradient} 
                                  flex items-center justify-center text-white mb-4 transform 
                                  transition-transform duration-300 group-hover:scale-110`}>
                      {experience.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {experience.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <CardDescription className="text-gray-600 text-base leading-relaxed mb-4">
                      {experience.description}
                    </CardDescription>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        {experience.stat}
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700">
                        Explore →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="planner" className="mt-12">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Zap className="h-6 w-6" />
                  Your Journey, Your Story
                </CardTitle>
                <CardDescription className="text-blue-100 text-lg">
                  Let AI weave your personal Jharkhand adventure
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      What Makes Your Journey Special?
                    </h4>
                    <div className="space-y-4">
                      {[
                        "Personalized paths through tribal villages",
                        "Real-time weather wisdom from local elders",
                        "Budget-friendly authentic experiences",
                        "Flexible plans that adapt to your rhythm"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Award className="h-5 w-5 text-purple-500" />
                      Smart Technology, Human Touch
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {[
                        "Local Wisdom AI", "Cultural Context", "Real-time Updates",
                        "Community Insights", "Eco-conscious", "Tribal Languages"
                      ].map((tech, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="px-4 py-2 border-purple-200 text-purple-700 hover:bg-purple-50"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-orange-600" />
                        <div>
                          <div className="font-semibold text-gray-900">Ready in Minutes</div>
                          <div className="text-sm text-gray-600">Your personalized itinerary awaits</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Link href="/ai-planner">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 
                                 text-white font-semibold px-8 py-3 rounded-full shadow-lg"
                    >
                      Start Planning Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community" className="mt-12">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Users className="h-6 w-6" />
                  Meet the Guardians of Tradition
                </CardTitle>
                <CardDescription className="text-green-100 text-lg">
                  Connect with the heartbeat of Jharkhand's tribal communities
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      icon: <Heart className="h-12 w-12 text-red-500" />,
                      title: "Artisan Stories",
                      description: "Meet the hands that craft dreams from metal and clay",
                      features: ["Dokra Metal Craft", "Paitkar Paintings", "Bamboo Artistry"]
                    },
                    {
                      icon: <Shield className="h-12 w-12 text-blue-500" />,
                      title: "Wisdom Keepers",
                      description: "Learn from elders who carry centuries of knowledge",
                      features: ["Traditional Healing", "Forest Wisdom", "Oral Histories"]
                    },
                    {
                      icon: <Calendar className="h-12 w-12 text-purple-500" />,
                      title: "Festival Guardians",
                      description: "Join celebrations that mark the rhythm of life",
                      features: ["Sarhul Festival", "Karam Festival", "Tusu Festival"]
                    }
                  ].map((community, idx) => (
                    <div key={idx} className="text-center group">
                      <div className="transform transition-transform duration-300 group-hover:scale-110">
                        {community.icon}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mt-4 mb-2">
                        {community.title}
                      </h4>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {community.description}
                      </p>
                      <div className="space-y-2">
                        {community.features.map((feature, fidx) => (
                          <Badge
                            key={fidx}
                            variant="secondary"
                            className="bg-green-100 text-green-800 block"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="eco" className="mt-12">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Leaf className="h-6 w-6" />
                  Nature's Sanctuary
                </CardTitle>
                <CardDescription className="text-green-100 text-lg">
                  Where every step honors the earth and every breath celebrates life
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <TreePine className="h-5 w-5 text-green-600" />
                      Sacred Natural Wonders
                    </h4>
                    <div className="space-y-4">
                      {[
                        { name: "Dalma Wildlife Sanctuary", desc: "Home to elephants and tribal wisdom" },
                        { name: "Netarhat", desc: "Queen of Chotanagpur's sunset views" },
                        { name: "Hundru Falls", desc: "Where the Subarnarekha sings" },
                        { name: "Topchanchi Lake", desc: "Mirror of the migrating birds" }
                      ].map((place, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                          <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <div className="font-semibold text-gray-900">{place.name}</div>
                            <div className="text-sm text-gray-600">{place.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Wind className="h-5 w-5 text-blue-600" />
                      Living in Harmony
                    </h4>
                    <div className="space-y-4">
                      {[
                        { icon: <Sun className="h-5 w-5 text-yellow-500" />, title: "Solar Powered Villages", desc: "Communities embracing clean energy" },
                        { icon: <DollarSign className="h-5 w-5 text-green-500" />, title: "Community Tourism", desc: "Profits shared with local guardians" },
                        { icon: <Target className="h-5 w-5 text-blue-500" />, title: "Zero Waste Journeys", desc: "Responsible travel practices" },
                        { icon: <Award className="h-5 w-5 text-purple-500" />, title: "Conservation Heroes", desc: "Local-led protection efforts" }
                      ].map((initiative, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                          <div className="text-blue-600">{initiative.icon}</div>
                          <div>
                            <div className="font-semibold text-gray-900">{initiative.title}</div>
                            <div className="text-sm text-gray-600">{initiative.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="culture" className="mt-12">
            <Card className="bg-white border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Drum className="h-6 w-6" />
                  Rhythms of Ancient Wisdom
                </CardTitle>
                <CardDescription className="text-purple-100 text-lg">
                  Where every dance step tells a story and every song carries history
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-purple-600" />
                      Living Languages
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "Santhali", speakers: "7 Million", status: "Recognized" },
                        { name: "Mundari", speakers: "2 Million", status: "Vibrant" },
                        { name: "Ho", speakers: "1.2 Million", status: "Thriving" },
                        { name: "Oraon", speakers: "2 Million", status: "Living" },
                        { name: "Munda", speakers: "1.5 Million", status: "Active" },
                        { name: "Kharia", speakers: "300K", status: "Preserved" }
                      ].map((language, idx) => (
                        <div key={idx} className="p-4 bg-purple-50 rounded-lg text-center">
                          <div className="font-bold text-gray-900">{language.name}</div>
                          <div className="text-sm text-gray-600">{language.speakers}</div>
                          <Badge variant="outline" className="mt-2 border-purple-200 text-purple-700">
                            {language.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <PaintBucket className="h-5 w-5 text-pink-600" />
                      Cultural Expressions
                    </h4>
                    <div className="space-y-4">
                      {[
                        {
                          title: "Chhau Dance",
                          description: "Martial dance tradition telling stories of valor",
                          image: "🎭"
                        },
                        {
                          title: "Jadur Pat",
                          description: "Ancient scroll paintings narrating tribal epics",
                          image: "🎨"
                        },
                        {
                          title: "Sohrai Art",
                          description: "Ritual wall paintings celebrating harvest",
                          image: "🖼️"
                        },
                        {
                          title: "Tribal Music",
                          description: "Drums and flutes that speak to the soul",
                          image: "🎵"
                        }
                      ].map((art, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-pink-50 rounded-lg">
                          <div className="text-3xl">{art.image}</div>
                          <div>
                            <div className="font-semibold text-gray-900">{art.title}</div>
                            <div className="text-sm text-gray-600">{art.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-12">
            <Card className="bg-white border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-3 text-3xl font-bold">
                      <BarChart3 className="h-8 w-8 text-indigo-200" />
                      Smart Tourism Insights
                    </CardTitle>
                    <CardDescription className="text-indigo-100 text-lg mt-2 font-medium">
                      Real-time impact analysis of community-based tourism in Jharkhand
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="w-fit bg-white/20 text-white border-white/40 backdrop-blur-md px-4 py-1">
                    Live Data Feed
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="p-8 bg-slate-50/50">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Visitor Trends Chart */}
                  <Card className="lg:col-span-2 border-0 shadow-md bg-white overflow-hidden group">
                    <CardHeader className="pb-2 border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-indigo-500" />
                          Tourist Arrivals (2024-25)
                        </CardTitle>
                        <select className="text-xs bg-slate-50 border-slate-200 rounded px-2 py-1 outline-none text-slate-600">
                          <option>Monthly</option>
                          <option>Quarterly</option>
                        </select>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6 h-[350px]">
                      <div className="w-full h-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={[
                            { month: 'Oct', eco: 2400, heritage: 1400, adventure: 800 },
                            { month: 'Nov', eco: 3200, heritage: 2100, adventure: 1200 },
                            { month: 'Dec', eco: 5800, heritage: 3800, adventure: 2400 },
                            { month: 'Jan', eco: 4100, heritage: 2800, adventure: 1900 },
                            { month: 'Feb', eco: 3600, heritage: 2400, adventure: 1500 },
                            { month: 'Mar', eco: 2900, heritage: 1900, adventure: 1100 },
                          ]}>
                            <defs>
                              <linearGradient id="colorEco" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                              </linearGradient>
                              <linearGradient id="colorHeritage" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                            <Tooltip
                              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area type="monotone" dataKey="eco" stroke="#10b981" fillOpacity={1} fill="url(#colorEco)" strokeWidth={3} />
                            <Area type="monotone" dataKey="heritage" stroke="#6366f1" fillOpacity={1} fill="url(#colorHeritage)" strokeWidth={3} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex items-center justify-center gap-6 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                          <span className="text-xs font-medium text-slate-600">Eco-Tourism</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                          <span className="text-xs font-medium text-slate-600">Heritage Sites</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Cultural Preservation Index */}
                  <Card className="border-0 shadow-md bg-white group">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-emerald-500" />
                        Preservation Index
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <div className="relative h-[250px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: 'Santhali', value: 40, color: '#f59e0b' },
                                { name: 'Mundari', value: 25, color: '#10b981' },
                                { name: 'Ho', value: 20, color: '#6366f1' },
                                { name: 'Others', value: 15, color: '#94a3b8' },
                              ]}
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={8}
                              dataKey="value"
                            >
                              {[
                                { name: 'Santhali', value: 40, color: '#f59e0b' },
                                { name: 'Mundari', value: 25, color: '#10b981' },
                                { name: 'Ho', value: 20, color: '#6366f1' },
                                { name: 'Others', value: 15, color: '#94a3b8' },
                              ].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <div className="text-2xl font-bold text-slate-800">84%</div>
                          <div className="text-[10px] uppercase font-bold text-slate-400">Total Index</div>
                        </div>
                      </div>
                      <div className="space-y-3 mt-2 px-2">
                        {[
                          { label: 'Artifact Preservation', value: 92, color: 'bg-amber-500' },
                          { label: 'Language Revitalization', value: 78, color: 'bg-emerald-500' },
                          { label: 'Community Empowerment', value: 87, color: 'bg-indigo-500' },
                        ].map((item, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-slate-600">{item.label}</span>
                              <span className="font-bold text-slate-900">{item.value}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid md:grid-cols-4 gap-6 mt-8">
                  {[
                    { label: 'Artisans Supported', value: '1,247', story: 'Global reach for tribal crafts', trend: '+23%', icon: <Users className="text-orange-500" /> },
                    { label: 'Green Energy Adopted', value: '84%', story: 'Solar micro-grids in villages', trend: '+15%', icon: <Sun className="text-amber-500" /> },
                    { label: 'Economic Inflow', value: '₹4.2Cr', story: 'Direct benefit to local families', trend: '+45%', icon: <DollarSign className="text-emerald-500" /> },
                    { label: 'Language Digitization', value: '600+', story: 'Oral histories recorded', trend: '+28%', icon: <Globe className="text-blue-500" /> }
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 group hover:border-indigo-200 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-indigo-50 transition-colors">
                          {stat.icon}
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{stat.trend}</span>
                      </div>
                      <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{stat.label}</div>
                      <div className="text-[10px] text-slate-400 leading-tight">{stat.story}</div>
                    </div>
                  ))}
                </div>

                {/* Sentiment Analysis Bar */}
                <div className="mt-8 bg-indigo-900 rounded-2xl p-6 text-white overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                    <Heart className="h-32 w-32" />
                  </div>
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-md">
                      <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-indigo-300" />
                        Experience Sentiment Analysis
                      </h4>
                      <p className="text-indigo-200 text-sm">
                        AI-powered analysis of visitor feedback showing deep emotional connection with local tribal guides.
                      </p>
                    </div>
                    <div className="flex-1 flex items-center justify-end gap-8">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-indigo-200">98.4%</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Positive Feedback</div>
                      </div>
                      <div className="h-12 w-[2px] bg-indigo-800"></div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-indigo-200">2.1k</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Global Reviews</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Final CTA Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 py-20">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Flame className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Your Journey Awaits</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Are You Ready to Write
            <br />
            <span className="text-yellow-300">Your Jharkhand Story?</span>
          </h2>

          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Join thousands who have discovered that the real treasure of Jharkhand
            isn't in its mines, but in its people, its forests, and its ancient wisdom.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ai-planner">
              <Button
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 font-semibold 
                           px-8 py-4 text-lg rounded-full shadow-xl transform hover:scale-105 
                           transition-all duration-200"
              >
                <Compass className="h-5 w-5 mr-2" />
                Start Your Adventure
              </Button>
            </Link>
            <Link href="/community">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 
                           font-semibold px-8 py-4 text-lg rounded-full shadow-lg transform 
                           hover:scale-105 transition-all duration-200"
              >
                <Heart className="h-5 w-5 mr-2" />
                Connect with Communities
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsChatbotOpen(true)}
          className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 
                     text-white rounded-full p-4 shadow-lg hover:shadow-xl transform hover:scale-110 
                     transition-all duration-200"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      </div>

      {/* Chatbot Component */}
      {isChatbotOpen && (
        <TourismChatbot
          isOpen={isChatbotOpen}
          onClose={() => setIsChatbotOpen(false)}
        />
      )}
    </div>
  );
}