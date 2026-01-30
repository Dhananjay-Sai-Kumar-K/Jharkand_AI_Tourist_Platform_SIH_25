"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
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
  ArrowLeft,
  Search,
  Filter,
  HandHeart,
  UserCheck,
  CalendarDays,
  Building,
  TreePine,
  Sparkles,
  Compass,
  Feather,
  Sun,
  Moon,
  Wind,
  Flame,
  Drum,
  Music,
  Palette,
  Mountain,
  Waves,
  RefreshCw
} from "lucide-react";
import Link from "next/link";

export default function Community() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("artisans");
  const [artisans, setArtisans] = useState<any[]>([]);
  const [guides, setGuides] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [artisansRes, guidesRes] = await Promise.all([
          fetch("/api/artisans"),
          fetch("/api/guides")
        ]);

        if (artisansRes.ok) setArtisans(await artisansRes.json());
        if (guidesRes.ok) setGuides(await guidesRes.json());
      } catch (error) {
        console.error("Error fetching community data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Data is now fetched from APIs

  const events = [
    {
      id: 1,
      name: "Sarhul Festival",
      date: "2024-03-15",
      location: "Ranchi",
      description: "Spring festival celebrating the marriage of Earth and Sun, with tribal dances and traditional rituals",
      category: "Cultural Festival",
      attendees: "5000+",
      image: "/api/placeholder/300/200",
      significance: "Sarhul marks the beginning of the New Year for many tribal communities, honoring nature spirits and seeking blessings for prosperity."
    },
    {
      id: 2,
      name: "Tusu Festival",
      date: "2024-01-14",
      location: "Purulia (near Jharkhand border)",
      description: "Harvest festival with folk songs, dances, and the making of traditional Tusu idols",
      category: "Harvest Festival",
      attendees: "3000+",
      image: "/api/placeholder/300/200",
      significance: "Tusu celebrates the harvest season and pays homage to the goddess Tusu, expressing gratitude for nature's abundance."
    },
    {
      id: 3,
      name: "Karma Festival",
      date: "2024-09-15",
      location: "Netarhat",
      description: "Festival celebrating nature and brotherhood with traditional Karma tree worship",
      category: "Cultural Festival",
      attendees: "2000+",
      image: "/api/placeholder/300/200",
      significance: "Karma festival symbolizes the sacred bond between humans and nature, promoting harmony and environmental stewardship."
    },
    {
      id: 4,
      name: "Handicraft Fair",
      date: "2024-12-01",
      location: "Jamshedpur",
      description: "Exhibition of traditional tribal handicrafts, live demonstrations, and cultural performances",
      category: "Craft Fair",
      attendees: "1500+",
      image: "/api/placeholder/300/200",
      significance: "This fair preserves and promotes traditional crafts, providing artisans a platform to share their ancestral skills."
    }
  ];

  const communities = [
    {
      id: 1,
      name: "Santhal Community",
      population: "7.4 million",
      language: "Santhali",
      region: "Eastern Jharkhand",
      specialties: ["Dokra art", "Paitkar painting", "Folk music"],
      image: "/api/placeholder/300/200",
      wisdom: "We are the children of the earth. Our traditions teach us to live in harmony with nature and respect all living beings."
    },
    {
      id: 2,
      name: "Munda Community",
      population: "2.1 million",
      language: "Mundari",
      region: "Central Jharkhand",
      specialties: ["Bamboo craft", "Traditional farming", "Folk dances"],
      image: "/api/placeholder/300/200",
      wisdom: "The land is our mother, the forest our father. We protect them as they have protected us for countless generations."
    },
    {
      id: 3,
      name: "Oraon Community",
      population: "1.9 million",
      language: "Kurukh",
      region: "Western Jharkhand",
      specialties: ["Tribal medicine", "Traditional music", "Agriculture"],
      image: "/api/placeholder/300/200",
      wisdom: "Our knowledge comes from the earth and the ancestors. We heal with herbs, pray with music, and live with gratitude."
    },
    {
      id: 4,
      name: "Ho Community",
      population: "1.4 million",
      language: "Ho",
      region: "Singhbhum region",
      specialties: ["Iron craft", "Folk tales", "Traditional festivals"],
      image: "/api/placeholder/300/200",
      wisdom: "Fire runs in our veins - the fire of the forge, the fire of our spirit, the fire that keeps our traditions alive."
    }
  ];

  const filteredArtisans = artisans.filter(artisan =>
    artisan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artisan.craft.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artisan.village.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGuides = guides.filter(guide =>
    guide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guide.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (typeof guide.languages === 'string' ? guide.languages : "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCommunities = communities.filter(community =>
    community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    community.language.toLowerCase().includes(searchTerm.toLowerCase()) ||
    community.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* Cultural Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-amber-800 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-red-800 rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-orange-800 rounded-lg"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 border-4 border-amber-700 rounded-full"></div>
      </div>

      {/* Header */}
      <div className="relative bg-gradient-to-r from-amber-700 to-orange-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:text-amber-200 transition-colors">
              <ArrowLeft className="h-5 w-5" />
              Back to Homeland
            </Link>
            <div className="flex items-center gap-2">
              <Drum className="h-5 w-5 text-amber-200" />
              <span className="text-amber-100 font-medium">Tribal Heartbeat</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Where Ancient Tribal Hearts
            <span className="text-amber-600 block mt-2">Beat in Harmony</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Step into the living tapestry of Jharkhand's tribal communities.
            Here, every artisan's hand tells a story, every guide's voice carries ancient wisdom,
            and every celebration echoes the rhythms of our ancestors.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600 h-6 w-6" />
            <Input
              type="text"
              placeholder="Search tribal wisdom, artisans, or sacred gatherings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-6 py-4 text-lg border-2 border-amber-200 rounded-xl focus:border-amber-400 focus:ring-amber-200 bg-white/80 backdrop-blur-sm"
            />
          </div>
        </div>

        {/* Cultural Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-amber-100 to-orange-100 border-amber-200 text-center transform hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <HandHeart className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-amber-800 mb-2">200+</div>
              <div className="text-sm text-amber-700 font-medium">Sacred Artisans</div>
              <div className="text-xs text-amber-600 mt-1">Keepers of ancient crafts</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-100 to-red-100 border-orange-200 text-center transform hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-orange-800 mb-2">50+</div>
              <div className="text-sm text-orange-700 font-medium">Wisdom Keepers</div>
              <div className="text-xs text-orange-600 mt-1">Guides to tribal heritage</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-100 to-pink-100 border-red-200 text-center transform hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CalendarDays className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-red-800 mb-2">100+</div>
              <div className="text-sm text-red-700 font-medium">Sacred Gatherings</div>
              <div className="text-xs text-red-600 mt-1">Festivals of ancestral joy</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-100 to-purple-100 border-pink-200 text-center transform hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-purple-800 mb-2">32</div>
              <div className="text-sm text-purple-700 font-medium">Tribal Nations</div>
              <div className="text-xs text-purple-600 mt-1">Diverse cultures, one land</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-white/80 backdrop-blur-sm p-1 rounded-xl border border-amber-200">
            <TabsTrigger
              value="artisans"
              className="flex items-center gap-2 data-[state=active]:bg-amber-500 data-[state=active]:text-white rounded-lg py-3"
            >
              <Palette className="h-4 w-4" />
              <span className="font-medium">Artisans</span>
            </TabsTrigger>
            <TabsTrigger
              value="guides"
              className="flex items-center gap-2 data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-lg py-3"
            >
              <Compass className="h-4 w-4" />
              <span className="font-medium">Guides</span>
            </TabsTrigger>
            <TabsTrigger
              value="events"
              className="flex items-center gap-2 data-[state=active]:bg-red-500 data-[state=active]:text-white rounded-lg py-3"
            >
              <CalendarDays className="h-4 w-4" />
              <span className="font-medium">Gatherings</span>
            </TabsTrigger>
            <TabsTrigger
              value="communities"
              className="flex items-center gap-2 data-[state=active]:bg-purple-500 data-[state=active]:text-white rounded-lg py-3"
            >
              <Building className="h-4 w-4" />
              <span className="font-medium">Communities</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="artisans" className="space-y-6">
            {isLoading ? (
              <div className="col-span-full flex flex-col items-center justify-center py-20 space-y-4">
                <RefreshCw className="h-12 w-12 animate-spin text-amber-600" />
                <p className="text-amber-800 animate-pulse font-medium">Listening for the artisan's call...</p>
              </div>
            ) : filteredArtisans.length > 0 ? (
              filteredArtisans.map((artisan) => (
                <Card key={artisan.id} className="bg-white/80 backdrop-blur-sm border-amber-200 hover:shadow-xl transition-all transform hover:scale-105">
                  {/* ... artisan card content same as before ... */}
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                          <Palette className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-amber-800">{artisan.name}</CardTitle>
                          <CardDescription className="text-amber-600 font-medium">{artisan.craft}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4 text-amber-500" />
                        <span className="font-medium">{artisan.village}</span>
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed italic">
                        "{artisan.story || artisan.bio || "Crafting stories from ancestral roots..."}"
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                        <HandHeart className="h-4 w-4 mr-2" />
                        Connect with Artisan
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-amber-200">
                <Palette className="h-12 w-12 text-amber-300 mx-auto mb-4" />
                <p className="text-amber-800 font-medium tracking-wide">The ancient paths are quiet. No artisans found matching this search.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="guides" className="space-y-6">
            {isLoading ? (
              <div className="col-span-full flex flex-col items-center justify-center py-20 space-y-4">
                <RefreshCw className="h-12 w-12 animate-spin text-orange-600" />
                <p className="text-orange-800 animate-pulse font-medium">The elders are gathering...</p>
              </div>
            ) : filteredGuides.length > 0 ? (
              filteredGuides.map((guide) => (
                <Card key={guide.id} className="bg-white/80 backdrop-blur-sm border-orange-200 hover:shadow-xl transition-all transform hover:scale-105">
                  {/* ... guide card content same as before but safe for empty values ... */}
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center shadow-lg">
                          <Compass className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-orange-800">{guide.name}</CardTitle>
                          <CardDescription className="text-orange-600 font-medium">{guide.specialty}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1">
                        {typeof guide.languages === 'string' ?
                          guide.languages.split(",").map((lang: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                              {lang.trim()}
                            </Badge>
                          )) : <Badge variant="outline">Local Dialect</Badge>
                        }
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed italic">
                        "{guide.philosophy || guide.bio || "Sharing the sacred stories of the land..."}"
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                        <Compass className="h-4 w-4 mr-2" />
                        Walk with Guide
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-orange-200">
                <Compass className="h-12 w-12 text-orange-300 mx-auto mb-4" />
                <p className="text-orange-800 font-medium tracking-wide">No guides found for the selected path.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="bg-white/80 backdrop-blur-sm border-red-200 hover:shadow-xl transition-all transform hover:scale-105">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-red-800">{event.name}</CardTitle>
                        <CardDescription className="text-red-600 font-medium">{event.category}</CardDescription>
                      </div>
                      <Badge variant="outline" className="bg-red-100 text-red-800 border-red-300">
                        <CalendarDays className="h-3 w-3 mr-1" />
                        {new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-gray-700 leading-relaxed">
                        {event.description}
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed">
                        <span className="font-semibold text-red-700">Sacred Meaning:</span> {event.significance}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4 text-red-500" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="h-4 w-4 text-red-500" />
                          <span>{event.attendees} souls</span>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                        <CalendarDays className="h-4 w-4 mr-2" />
                        Join the Celebration
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="communities" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCommunities.map((community) => (
                <Card key={community.id} className="bg-white/80 backdrop-blur-sm border-purple-200 hover:shadow-xl transition-all transform hover:scale-105">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-purple-800">{community.name}</CardTitle>
                        <CardDescription className="text-purple-600 font-medium">{community.region}</CardDescription>
                      </div>
                      <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-300">
                        <Users className="h-3 w-3 mr-1" />
                        {community.population}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-gray-700 leading-relaxed">
                        <em>"{community.wisdom}"</em>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Ancestral Tongue</div>
                        <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                          {community.language}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Sacred Gifts</div>
                        <div className="flex flex-wrap gap-1">
                          {community.specialties.map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                        <Building className="h-4 w-4 mr-2" />
                        Visit Community
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}