"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Users,
  MapPin,
  Star,
  Calendar,
  ShoppingBag,
  HandHeart,
  Shield,
  TrendingUp,
  Search,
  Filter,
  Heart,
  MessageSquare,
  Camera,
  Award,
  Clock,
  DollarSign,
  CheckCircle2,
  ExternalLink
} from "lucide-react";

interface Artisan {
  id: string;
  name: string;
  community: string;
  craft: string;
  location: string;
  rating: number;
  experience: number;
  verified: boolean;
  blockchainHash?: string; // Blockchain verification hash
  specialties: string[];
  story: string;
  products: {
    id: string;
    name: string;
    price: number;
    description: string;
    images: string[];
    category: string;
  }[];
  contact: {
    phone: string;
    email: string;
    address: string;
  };
}

interface Guide {
  id: string;
  name: string;
  community: string;
  languages: string[];
  specialties: string[];
  experience: number;
  rating: number;
  verified: boolean;
  blockchainHash?: string; // Blockchain verification hash
  certifications: string[];
  bio: string;
  tours: {
    id: string;
    name: string;
    duration: number;
    price: number;
    maxGroupSize: number;
    difficulty: string;
  }[];
  availability: {
    date: string;
    slots: number;
  }[];
}

interface Event {
  id: string;
  name: string;
  type: "festival" | "workshop" | "cultural_show" | "market";
  community: string;
  date: string;
  location: string;
  description: string;
  participants: number;
  maxParticipants: number;
  price: number;
  highlights: string[];
  requirements: string[];
}

interface Community {
  id: string;
  name: string;
  population: number;
  location: string;
  language: string;
  traditions: string[];
  festivals: string[];
  crafts: string[];
  tourismImpact: {
    visitors: number;
    revenue: number;
    jobs: number;
  };
}

export default function LocalCommunitiesIntegration() {
  const [selectedTab, setSelectedTab] = useState<string>("artisans");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterCommunity, setFilterCommunity] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  // Mock data
  const artisans: Artisan[] = [
    {
      id: "1",
      name: "Sunita Devi",
      community: "Santhali",
      craft: "Tribal Painting",
      location: "Dumka",
      rating: 4.8,
      experience: 15,
      verified: true,
      blockchainHash: "0x8fa2...b931",
      specialties: ["Sohrai Painting", "Kohbar Art", "Nature Motifs"],
      story: "Sunita Devi learned traditional Santhali painting from her grandmother. She specializes in depicting tribal life and nature using natural colors made from clay and leaves.",
      products: [
        {
          id: "p1",
          name: "Traditional Sohrai Painting",
          price: 2500,
          description: "Hand-painted tribal art on cloth using natural colors",
          images: ["/sohrai-painting.jpg"],
          category: "Wall Art"
        },
        {
          id: "p2",
          name: "Tribal Life Canvas",
          price: 3500,
          description: "Depiction of daily tribal life in traditional style",
          images: ["/tribal-canvas.jpg"],
          category: "Wall Art"
        }
      ],
      contact: {
        phone: "+91 9876543210",
        email: "sunita@example.com",
        address: "Village Dumka, Jharkhand"
      }
    },
    {
      id: "2",
      name: "Ramesh Soren",
      community: "Santhali",
      craft: "Bamboo Craft",
      location: "Pakur",
      rating: 4.6,
      experience: 20,
      verified: true,
      blockchainHash: "0xbc21...4d9e",
      specialties: ["Basket Weaving", "Furniture", "Decorative Items"],
      story: "Ramesh Soren is a master bamboo craftsman who creates functional and decorative items using sustainable bamboo harvesting techniques.",
      products: [
        {
          id: "b1",
          name: "Traditional Bamboo Basket",
          price: 800,
          description: "Handwoven basket for daily use",
          images: ["/bamboo-basket.jpg"],
          category: "Household"
        },
        {
          id: "b2",
          name: "Decorative Bamboo Lamp",
          price: 1200,
          description: "Eco-friendly bamboo lamp with traditional designs",
          images: ["/bamboo-lamp.jpg"],
          category: "Decorative"
        }
      ],
      contact: {
        phone: "+91 9876543211",
        email: "ramesh@example.com",
        address: "Village Pakur, Jharkhand"
      }
    }
  ];

  const guides: Guide[] = [
    {
      id: "g1",
      name: "Birsa Munda",
      community: "Munda",
      languages: ["English", "Hindi", "Santhali"],
      specialties: ["Tribal Culture", "Wildlife", "History"],
      experience: 12,
      rating: 4.9,
      verified: true,
      blockchainHash: "0x3e9a...f821",
      certifications: ["Jharkhand Tourism Certified", "First Aid Trained"],
      bio: "Birsa is a passionate guide who loves sharing the rich cultural heritage of Jharkhand's tribal communities with visitors.",
      tours: [
        {
          id: "t1",
          name: "Tribal Village Experience",
          duration: 4,
          price: 1500,
          maxGroupSize: 8,
          difficulty: "Easy"
        },
        {
          id: "t2",
          name: "Betla National Park Safari",
          duration: 6,
          price: 2500,
          maxGroupSize: 6,
          difficulty: "Moderate"
        }
      ],
      availability: [
        { date: "2024-01-20", slots: 4 },
        { date: "2024-01-21", slots: 6 },
        { date: "2024-01-22", slots: 8 }
      ]
    },
    {
      id: "g2",
      name: "Sita Murmu",
      community: "Santhali",
      languages: ["English", "Hindi", "Santhali", "Bengali"],
      specialties: ["Cultural Tours", "Handicraft Workshops", "Traditional Cuisine"],
      experience: 8,
      rating: 4.7,
      verified: true,
      blockchainHash: "0x5d91...b3e4",
      certifications: ["Cultural Heritage Guide", "Food Safety Certified"],
      bio: "Sita specializes in cultural immersion experiences and traditional craft workshops.",
      tours: [
        {
          id: "t3",
          name: "Traditional Craft Workshop",
          duration: 3,
          price: 1000,
          maxGroupSize: 10,
          difficulty: "Easy"
        },
        {
          id: "t4",
          name: "Tribal Cuisine Experience",
          duration: 2,
          price: 800,
          maxGroupSize: 12,
          difficulty: "Easy"
        }
      ],
      availability: [
        { date: "2024-01-20", slots: 8 },
        { date: "2024-01-21", slots: 10 },
        { date: "2024-01-23", slots: 6 }
      ]
    }
  ];

  const events: Event[] = [
    {
      id: "e1",
      name: "Sarhul Festival",
      type: "festival",
      community: "All Tribes",
      date: "2024-03-15",
      location: "Ranchi",
      description: "Traditional spring festival celebrating nature and tribal culture with dance, music, and rituals.",
      participants: 450,
      maxParticipants: 500,
      price: 0,
      highlights: ["Traditional Dance", "Tribal Music", "Ritual Ceremonies", "Local Cuisine"],
      requirements: ["Modest dress recommended", "Respect local customs", "Photography allowed with permission"]
    },
    {
      id: "e2",
      name: "Tribal Handicraft Workshop",
      type: "workshop",
      community: "Santhali",
      date: "2024-01-25",
      location: "Dumka",
      description: "Learn traditional Sohrai painting techniques from master artisans.",
      participants: 18,
      maxParticipants: 20,
      price: 500,
      highlights: ["Hands-on learning", "Take home your artwork", "Meet master artisans", "Traditional lunch included"],
      requirements: ["Basic art supplies provided", "Wear old clothes", "No prior experience needed"]
    }
  ];

  const communities: Community[] = [
    {
      id: "c1",
      name: "Santhali",
      population: 7500000,
      location: "Eastern Jharkhand",
      language: "Santhali",
      traditions: ["Sohrai Painting", "Traditional Dance", "Folk Music"],
      festivals: ["Sarhul", "Karma", "Mage Porob"],
      crafts: ["Bamboo Work", "Tribal Painting", "Pottery"],
      tourismImpact: {
        visitors: 45000,
        revenue: 2250000,
        jobs: 1200
      }
    },
    {
      id: "c2",
      name: "Munda",
      population: 2000000,
      location: "Central Jharkhand",
      language: "Mundari",
      traditions: ["Traditional Dance", "Storytelling", "Rituals"],
      festivals: ["Sarhul", "Karma", "Phagu"],
      crafts: ["Metal Work", "Weaving", "Jewelry Making"],
      tourismImpact: {
        visitors: 32000,
        revenue: 1600000,
        jobs: 850
      }
    }
  ];

  const filteredArtisans = artisans.filter(artisan =>
    artisan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    artisan.craft.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGuides = guides.filter(guide =>
    guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.specialties.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "festival":
        return <Calendar className="h-4 w-4" />;
      case "workshop":
        return <HandHeart className="h-4 w-4" />;
      case "cultural_show":
        return <Camera className="h-4 w-4" />;
      case "market":
        return <ShoppingBag className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Moderate":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Local Communities Integration</h1>
        <p className="text-gray-600 mb-6">
          Connect with authentic tribal communities, artisans, and cultural experiences in Jharkhand
        </p>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search artisans, guides, or events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterCommunity} onValueChange={setFilterCommunity}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by community" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Communities</SelectItem>
              <SelectItem value="santhali">Santhali</SelectItem>
              <SelectItem value="munda">Munda</SelectItem>
              <SelectItem value="ho">Ho</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="craft">Craft</SelectItem>
              <SelectItem value="guide">Guide</SelectItem>
              <SelectItem value="event">Event</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{artisans.length}</div>
              <div className="text-sm text-gray-600">Artisans</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <MapPin className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{guides.length}</div>
              <div className="text-sm text-gray-600">Guides</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Calendar className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{events.length}</div>
              <div className="text-sm text-gray-600">Events</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{communities.length}</div>
              <div className="text-sm text-gray-600">Communities</div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="artisans">Artisans</TabsTrigger>
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="communities">Communities</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
        </TabsList>

        <TabsContent value="artisans" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtisans.map((artisan) => (
              <Card key={artisan.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{artisan.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        {artisan.location}
                      </CardDescription>
                    </div>
                    {artisan.verified && (
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1">
                          <Shield className="h-3 w-3" />
                          Blockchain Verified
                        </Badge>
                        <span className="text-[10px] text-gray-400 font-mono tracking-tighter">
                          {artisan.blockchainHash}
                        </span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{artisan.community}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium">{artisan.rating}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-1">Specialty: {artisan.craft}</p>
                      <p className="text-xs text-gray-600 mb-2">{artisan.experience} years experience</p>
                      <p className="text-sm text-gray-700 line-clamp-3">{artisan.story}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {artisan.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Available Products:</h4>
                      {artisan.products.slice(0, 2).map((product) => (
                        <div key={product.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div>
                            <p className="text-sm font-medium">{product.name}</p>
                            <p className="text-xs text-gray-600">{product.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">₹{product.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guides" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <Card key={guide.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{guide.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Users className="h-3 w-3" />
                        {guide.community} Community
                      </CardDescription>
                    </div>
                    {guide.verified && (
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1">
                          <Shield className="h-3 w-3" />
                          Blockchain Verified
                        </Badge>
                        <span className="text-[10px] text-gray-400 font-mono tracking-tighter">
                          {guide.blockchainHash}
                        </span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium">{guide.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">{guide.experience} years experience</span>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Languages:</p>
                      <div className="flex flex-wrap gap-1">
                        {guide.languages.map((language, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {guide.specialties.map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-700 mb-3">{guide.bio}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Available Tours:</p>
                      <div className="space-y-2">
                        {guide.tours.slice(0, 2).map((tour) => (
                          <div key={tour.id} className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-sm">{tour.name}</h5>
                              <Badge className={getDifficultyColor(tour.difficulty)}>
                                {tour.difficulty}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-600">
                              <span>{tour.duration} hours</span>
                              <span>₹{tour.price}</span>
                              <span>Max {tour.maxGroupSize} people</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Tour
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {getEventTypeIcon(event.type)}
                        {event.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        {new Date(event.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{event.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{event.community}</Badge>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">{event.participants}/{event.maxParticipants}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-700 mb-3">{event.description}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Highlights:</p>
                      <div className="flex flex-wrap gap-1">
                        {event.highlights.map((highlight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Requirements:</p>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {event.requirements.map((req, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3 w-3 text-green-500" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold">
                        {event.price === 0 ? "Free" : `₹${event.price}`}
                      </div>
                      <Button size="sm">
                        Register Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="communities" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {communities.map((community) => (
              <Card key={community.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{community.name} Community</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <MapPin className="h-3 w-3" />
                    {community.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Population:</span>
                        <p className="font-medium">{community.population.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Language:</span>
                        <p className="font-medium">{community.language}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Traditions:</p>
                      <div className="flex flex-wrap gap-1">
                        {community.traditions.map((tradition, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tradition}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Festivals:</p>
                      <div className="flex flex-wrap gap-1">
                        {community.festivals.map((festival, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {festival}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Traditional Crafts:</p>
                      <div className="flex flex-wrap gap-1">
                        {community.crafts.map((craft, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {craft}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-sm font-medium mb-3">Tourism Impact</h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-lg font-bold text-blue-600">
                            {community.tourismImpact.visitors.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-600">Visitors</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-green-600">
                            ₹{(community.tourismImpact.revenue / 1000000).toFixed(1)}M
                          </p>
                          <p className="text-xs text-gray-600">Revenue</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-purple-600">
                            {community.tourismImpact.jobs.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-600">Jobs</p>
                        </div>
                      </div>
                    </div>

                    <Button size="sm" className="w-full">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="marketplace" className="mt-6">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artisans.flatMap(artisan => artisan.products).map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="aspect-square bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
                    <ShoppingBag className="h-12 w-12 text-gray-400" />
                  </div>
                  <CardTitle className="text-base">{product.name}</CardTitle>
                  <CardDescription>{product.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold">₹{product.price}</div>
                    <Button size="sm">
                      <Heart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}