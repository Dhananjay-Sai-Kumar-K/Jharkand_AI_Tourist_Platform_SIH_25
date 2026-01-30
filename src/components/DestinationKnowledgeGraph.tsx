"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  Search, 
  Filter, 
  Network, 
  Star,
  Clock,
  DollarSign,
  Leaf,
  Users,
  Calendar,
  TrendingUp,
  Eye,
  Route,
  Info
} from "lucide-react";

interface Destination {
  id: string;
  name: string;
  type: string;
  category: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    district: string;
  };
  attributes: {
    bestSeason: string[];
    openingHours: string;
    entryFee: number;
    popularity: number;
    ecoFriendly: boolean;
    accessibility: string[];
  };
  connections: {
    destinations: string[];
    transportModes: string[];
    travelTime: Record<string, number>;
  };
  culturalSignificance: {
    tribalCommunities: string[];
    festivals: string[];
    crafts: string[];
  };
  activities: string[];
  images: string[];
}

export default function DestinationKnowledgeGraph() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [viewMode, setViewMode] = useState("graph");

  // Mock data for Jharkhand destinations
  const destinations: Destination[] = [
    {
      id: "1",
      name: "Betla National Park",
      type: "Wildlife Sanctuary",
      category: "Nature & Wildlife",
      description: "One of India's oldest tiger reserves with rich biodiversity and tribal heritage.",
      location: {
        lat: 23.25,
        lng: 84.15,
        district: "Latehar"
      },
      attributes: {
        bestSeason: ["October to March"],
        openingHours: "6:00 AM - 5:00 PM",
        entryFee: 100,
        popularity: 4.5,
        ecoFriendly: true,
        accessibility: ["Partial Wheelchair Access"]
      },
      connections: {
        destinations: ["Netarhat", "Hundru Falls"],
        transportModes: ["Bus", "Car", "Taxi"],
        travelTime: {
          "Netarhat": 120,
          "Hundru Falls": 180
        }
      },
      culturalSignificance: {
        tribalCommunities: ["Oraon", "Munda"],
        festivals: ["Sarhul", "Karma"],
        crafts: ["Bamboo Work", "Tribal Paintings"]
      },
      activities: ["Wildlife Safari", "Bird Watching", "Nature Walk", "Tribal Village Visit"],
      images: ["/betla-park.jpg"]
    },
    {
      id: "2",
      name: "Netarhat",
      type: "Hill Station",
      category: "Nature & Scenic",
      description: "Queen of Chotanagpur plateau, famous for spectacular sunrises and sunsets.",
      location: {
        lat: 23.48,
        lng: 84.27,
        district: "Latehar"
      },
      attributes: {
        bestSeason: ["September to February"],
        openingHours: "Always Open",
        entryFee: 0,
        popularity: 4.3,
        ecoFriendly: true,
        accessibility: ["Limited Access"]
      },
      connections: {
        destinations: ["Betla National Park", "Ranchi"],
        transportModes: ["Bus", "Car"],
        travelTime: {
          "Betla National Park": 120,
          "Ranchi": 156
        }
      },
      culturalSignificance: {
        tribalCommunities: ["Oraon", "Munda"],
        festivals: ["Sarhul"],
        crafts: ["Tribal Jewelry", "Handloom"]
      },
      activities: ["Sunrise Viewing", "Trekking", "Photography", "Stargazing"],
      images: ["/netarhat.jpg"]
    },
    {
      id: "3",
      name: "Hundru Falls",
      type: "Waterfall",
      category: "Nature & Waterfall",
      description: "One of the highest waterfalls in Jharkhand, cascading from a height of 320 feet.",
      location: {
        lat: 23.38,
        lng: 85.68,
        district: "Ranchi"
      },
      attributes: {
        bestSeason: ["October to March"],
        openingHours: "8:00 AM - 6:00 PM",
        entryFee: 30,
        popularity: 4.2,
        ecoFriendly: true,
        accessibility: ["Stairs Required"]
      },
      connections: {
        destinations: ["Ranchi", "Jonha Falls"],
        transportModes: ["Bus", "Car", "Auto"],
        travelTime: {
          "Ranchi": 45,
          "Jonha Falls": 60
        }
      },
      culturalSignificance: {
        tribalCommunities: ["Munda", "Ho"],
        festivals: ["Karma"],
        crafts: ["Stone Carving", "Tribal Art"]
      },
      activities: ["Swimming", "Photography", "Picnic", "Nature Walk"],
      images: ["/hundru-falls.jpg"]
    },
    {
      id: "4",
      name: "Deoghar",
      type: "Religious Site",
      category: "Spiritual & Religious",
      description: "Home to the famous Baidyanath Dham temple, one of the 12 Jyotirlingas.",
      location: {
        lat: 24.48,
        lng: 86.70,
        district: "Deoghar"
      },
      attributes: {
        bestSeason: ["October to March"],
        openingHours: "4:00 AM - 9:00 PM",
        entryFee: 0,
        popularity: 4.8,
        ecoFriendly: false,
        accessibility: ["Wheelchair Access", "Elder Friendly"]
      },
      connections: {
        destinations: ["Ranchi", "Dumka"],
        transportModes: ["Train", "Bus", "Car"],
        travelTime: {
          "Ranchi": 300,
          "Dumka": 90
        }
      },
      culturalSignificance: {
        tribalCommunities: ["Santhal", "Munda"],
        festivals: ["Shravani Mela", "Shivratri"],
        crafts: ["Religious Items", "Tribal Crafts"]
      },
      activities: ["Temple Visit", "Prayer", "Religious Ceremonies", "Cultural Events"],
      images: ["/deoghar.jpg"]
    },
    {
      id: "5",
      name: "Tribal Research Institute",
      type: "Cultural Center",
      category: "Heritage & Culture",
      description: "Showcase of Jharkhand's rich tribal heritage, culture, and traditions.",
      location: {
        lat: 23.34,
        lng: 85.31,
        district: "Ranchi"
      },
      attributes: {
        bestSeason: ["Throughout Year"],
        openingHours: "10:00 AM - 5:00 PM",
        entryFee: 20,
        popularity: 3.8,
        ecoFriendly: true,
        accessibility: ["Wheelchair Access", "Child Friendly"]
      },
      connections: {
        destinations: ["Ranchi Lake", "State Museum"],
        transportModes: ["Auto", "Bus", "Car"],
        travelTime: {
          "Ranchi Lake": 20,
          "State Museum": 15
        }
      },
      culturalSignificance: {
        tribalCommunities: ["All Major Tribes"],
        festivals: ["All Tribal Festivals"],
        crafts: ["All Tribal Crafts"]
      },
      activities: ["Museum Tour", "Cultural Shows", "Craft Workshops", "Research"],
      images: ["/tribal-research.jpg"]
    }
  ];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || dest.type === filterType;
    const matchesCategory = filterCategory === "all" || dest.category === filterCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  const uniqueTypes = Array.from(new Set(destinations.map(d => d.type)));
  const uniqueCategories = Array.from(new Set(destinations.map(d => d.category)));

  const renderGraphView = () => (
    <div className="relative h-96 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
      <div className="text-center">
        <Network className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 mb-4">Interactive Knowledge Graph Visualization</p>
        <p className="text-sm text-gray-500">
          Shows relationships between destinations, travel times, and cultural connections
        </p>
      </div>
      
      {/* Simplified graph representation */}
      <div className="absolute inset-0 pointer-events-none">
        {filteredDestinations.map((dest, index) => {
          const angle = (index * 72) * Math.PI / 180; // 5 destinations in circle
          const radius = 120;
          const centerX = 200;
          const centerY = 150;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          
          return (
            <div
              key={dest.id}
              className="absolute w-16 h-16 bg-blue-100 rounded-full border-2 border-blue-300 flex items-center justify-center cursor-pointer hover:bg-blue-200 transition-colors"
              style={{ left: x - 32, top: y - 32 }}
              onClick={() => setSelectedDestination(dest)}
            >
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderListView = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {filteredDestinations.map((destination) => (
        <Card 
          key={destination.id} 
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setSelectedDestination(destination)}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{destination.name}</CardTitle>
                <CardDescription className="text-sm">{destination.type}</CardDescription>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium">{destination.attributes.popularity}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {destination.description}
            </p>
            <div className="flex flex-wrap gap-1 mb-3">
              <Badge variant="secondary" className="text-xs">
                {destination.category}
              </Badge>
              {destination.attributes.ecoFriendly && (
                <Badge variant="outline" className="text-xs">
                  <Leaf className="h-3 w-3 mr-1" />
                  Eco-Friendly
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {destination.location.district}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                ₹{destination.attributes.entryFee}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Destination Knowledge Graph</h1>
        <p className="text-gray-600 mb-6">
          Explore Jharkhand's tourism destinations with intelligent connections and insights
        </p>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {uniqueTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {uniqueCategories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={viewMode === "graph" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("graph")}
          >
            <Network className="h-4 w-4 mr-2" />
            Graph View
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <Eye className="h-4 w-4 mr-2" />
            List View
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {viewMode === "graph" ? renderGraphView() : renderListView()}
        </div>

        {/* Destination Details Panel */}
        <div className="lg:col-span-1">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                Destination Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedDestination ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedDestination.name}</h3>
                    <p className="text-sm text-gray-600">{selectedDestination.type}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-700">{selectedDestination.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">District:</span>
                      <p className="text-gray-600">{selectedDestination.location.district}</p>
                    </div>
                    <div>
                      <span className="font-medium">Entry Fee:</span>
                      <p className="text-gray-600">₹{selectedDestination.attributes.entryFee}</p>
                    </div>
                    <div>
                      <span className="font-medium">Hours:</span>
                      <p className="text-gray-600">{selectedDestination.attributes.openingHours}</p>
                    </div>
                    <div>
                      <span className="font-medium">Rating:</span>
                      <p className="text-gray-600">{selectedDestination.attributes.popularity}/5</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Best Season:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedDestination.attributes.bestSeason.map(season => (
                        <Badge key={season} variant="outline" className="text-xs">
                          {season}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Activities:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedDestination.activities.map(activity => (
                        <Badge key={activity} variant="secondary" className="text-xs">
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Tribal Communities:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedDestination.culturalSignificance.tribalCommunities.map(community => (
                        <Badge key={community} variant="outline" className="text-xs">
                          {community}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Connected Destinations:</span>
                    <div className="mt-2 space-y-1">
                      {selectedDestination.connections.destinations.map(dest => (
                        <div key={dest} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1">
                            <Route className="h-3 w-3" />
                            {dest}
                          </span>
                          <span className="text-gray-500">
                            {selectedDestination.connections.travelTime[dest]} min
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a destination to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">{destinations.length}</div>
            <div className="text-sm text-gray-600">Total Destinations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">
              {Array.from(new Set(destinations.flatMap(d => d.culturalSignificance.tribalCommunities))).length}
            </div>
            <div className="text-sm text-gray-600">Tribal Communities</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Leaf className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">
              {destinations.filter(d => d.attributes.ecoFriendly).length}
            </div>
            <div className="text-sm text-gray-600">Eco-Friendly Sites</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">
              {(destinations.reduce((sum, d) => sum + d.attributes.popularity, 0) / destinations.length).toFixed(1)}
            </div>
            <div className="text-sm text-gray-600">Avg. Rating</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}