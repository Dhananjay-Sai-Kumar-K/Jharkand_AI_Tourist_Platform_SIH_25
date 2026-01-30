"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin as MapPinIcon,
  Users as UsersIcon,
  Leaf as LeafIcon,
  Calendar as CalendarIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  MessageSquare as MessageSquareIcon,
  Globe as GlobeIcon,
  Heart as HeartIcon,
  Zap as ZapIcon,
  Shield as ShieldIcon,
  BarChart3 as BarChart3Icon,
  ArrowLeft as ArrowLeftIcon,
  Clock as ClockIcon,
  DollarSign as DollarSignIcon,
  Target as TargetIcon,
  CheckCircle as CheckCircleIcon,
  AlertCircle as AlertCircleIcon,
  Mountain as MountainIcon,
  Waves as WavesIcon,
  Building as BuildingIcon,
  Camera as CameraIcon,
  TreePine as TreePineIcon,
  Sparkles as SparklesIcon,
  Compass as CompassIcon,
  Feather as FeatherIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  Wind as WindIcon,
  Car as CarIcon,
  Bus as BusIcon,
  Train as TrainIconRaw,
  Cloud as CloudIcon,
  CloudRain as CloudRainIcon,
  CloudSun as CloudSunIcon,
  Thermometer as ThermometerIcon,
  Droplets as DropletsIcon,
  Navigation as NavigationIcon,
  Palette as PaletteIcon,
  UserCheck as UserCheckIcon,
  ExternalLink as ExternalLinkIcon,
  Download as DownloadIcon,
  RefreshCw as RefreshCwIcon,
  Share2 as Share2Icon,
  Copy as CopyIcon,
  Plus,
  Maximize2,
  Check as CheckIcon
} from "lucide-react";
import Link from "next/link";
import { VerifiedBadge } from "@/components/blockchain/VerifiedBadge";
import { useSearchParams } from "next/navigation";
import TourismChatbot from "@/components/tourism-chatbot";
import TripMap from "@/components/TripMap";
import { toast } from "sonner";
import VRPreview from "@/components/VRPreview";

interface Destination {
  id: string;
  name: string;
  category: string;
  fee: string;
  latitude: number;
  longitude: number;
  city: string;
  description?: string;
}

interface Artisan {
  id: string;
  name: string;
  craft: string;
  village: string;
  bio?: string;
  story?: string;
  rating?: number;
}

interface Guide {
  id: string;
  name: string;
  specialty: string;
  location: string;
  languages: string;
  rating?: number;
}

interface Activity {
  name: string;
  time: string;
  description: string;
}

interface DayPlan {
  day: number;
  city: string;
  activities: Activity[];
  localTip: string;
}

interface Itinerary {
  title: string;
  description: string;
  preferences: any;
  destinations: Destination[];
  estimatedBudget: string;
  bestTime: string;
  totalDuration: string;
  highlights: string[];
  days: DayPlan[];
  enhancedFeatures: {
    weather: any;
    prices: any;
    meals: any[];
    routes: any[];
    hotelStrategies: string;
  };
}

interface MealDetails {
  breakfast: any;
  lunch: any;
  dinner: any;
  snacks: any;
}

interface MealPlanItem {
  city: string;
  meals: MealDetails;
  estimatedCost: number;
}

// Safe Lucide Icons (bypassing strict prop errors in React 19)
const MapPin = MapPinIcon as any;
const Users = UsersIcon as any;
const Leaf = LeafIcon as any;
const Calendar = CalendarIcon as any;
const Star = StarIcon as any;
const TrendingUp = TrendingUpIcon as any;
const MessageSquare = MessageSquareIcon as any;
const Globe = GlobeIcon as any;
const Heart = HeartIcon as any;
const Zap = ZapIcon as any;
const Shield = ShieldIcon as any;
const BarChart3 = BarChart3Icon as any;
const ArrowLeft = ArrowLeftIcon as any;
const Clock = ClockIcon as any;
const DollarSign = DollarSignIcon as any;
const Target = TargetIcon as any;
const CheckCircle = CheckCircleIcon as any;
const AlertCircle = AlertCircleIcon as any;
const Mountain = MountainIcon as any;
const Waves = WavesIcon as any;
const Building = BuildingIcon as any;
const Camera = CameraIcon as any;
const TreePine = TreePineIcon as any;
const Sparkles = SparklesIcon as any;
const Compass = CompassIcon as any;
const Feather = FeatherIcon as any;
const Palette = PaletteIcon as any;
const UserCheck = UserCheckIcon as any;
const Sun = SunIcon as any;
const Moon = MoonIcon as any;
const Wind = WindIcon as any;
const Car = CarIcon as any;
const Bus = BusIcon as any;
const Train = TrainIconRaw as any;
const TrainIcon = TrainIconRaw as any;
const Cloud = CloudIcon as any;
const CloudRain = CloudRainIcon as any;
const CloudSun = CloudSunIcon as any;
const Thermometer = ThermometerIcon as any;
const Droplets = DropletsIcon as any;
const Navigation = NavigationIcon as any;
const ExternalLink = ExternalLinkIcon as any;
const Download = DownloadIcon as any;
const RefreshCw = RefreshCwIcon as any;
const Share = Share2Icon as any;
const Copy = CopyIcon as any;
const Check = CheckIcon as any;
const PlusIcon = Plus as any;

interface PreferenceState {
  travelerType: string;
  numberOfPeople: number;
  interests: string[];
  budget: string;
  duration: string;
  specialRequirements: string;
}

interface Hotel {
  name: string;
  city: string;
  price: number;
  rating: number;
  amenities: string[];
}

interface Transport {
  type: string;
  mode: string;
  costPerKm: number;
  capacity: number;
  comfort: string;
  flexibility: string;
}

interface WeatherDetail {
  avgTemp: number;
  rainfall: number;
  best?: boolean;
  good?: boolean;
  avoid?: boolean;
  monsoon?: boolean;
}

interface WeatherData {
  current: {
    temp: number;
    condition: string;
    humidity: number;
    windSpeed: number;
  };
  monthly: Record<string, WeatherDetail>;
}

// Destination data from the provided GeoJSON
// Hardcoded mock data is now replaced by database-driven destinations fetched in the component.
const destinations: Destination[] = [];

// Hotel data
const hotels: Hotel[] = [
  // Ranchi
  { name: "Hotel Radisson Blu Ranchi", city: "Ranchi", price: 4500, rating: 4.5, amenities: ["WiFi", "Pool", "Gym", "Spa"] },
  { name: "Hotel Chanakya BNR", city: "Ranchi", price: 3500, rating: 4.3, amenities: ["WiFi", "Restaurant", "Bar"] },
  { name: "Hotel Yuvraj Palace", city: "Ranchi", price: 2500, rating: 4.0, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Capitol Hill", city: "Ranchi", price: 2000, rating: 3.8, amenities: ["WiFi", "AC", "Parking"] },

  // Jamshedpur
  { name: "The Sonnet Jamshedpur", city: "Jamshedpur", price: 4000, rating: 4.4, amenities: ["WiFi", "Pool", "Gym", "Restaurant"] },
  { name: "Hotel Alcor", city: "Jamshedpur", price: 3000, rating: 4.1, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Sitara", city: "Jamshedpur", price: 2200, rating: 3.9, amenities: ["WiFi", "AC", "Parking"] },

  // Dhanbad
  { name: "Hotel Ashirwad", city: "Dhanbad", price: 2800, rating: 4.2, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Pinnacle", city: "Dhanbad", price: 2000, rating: 3.7, amenities: ["WiFi", "AC", "Parking"] },

  // Bokaro
  { name: "Hotel Bokaro International", city: "Bokaro", price: 2500, rating: 4.0, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Green Park", city: "Bokaro", price: 1800, rating: 3.6, amenities: ["WiFi", "AC", "Parking"] },

  // Deoghar
  { name: "Hotel Yogmaya", city: "Deoghar", price: 2200, rating: 4.1, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Kameshwar", city: "Deoghar", price: 1500, rating: 3.5, amenities: ["WiFi", "AC", "Parking"] },

  // Hazaribagh
  { name: "Hotel Vinayak", city: "Hazaribagh", price: 2000, rating: 3.8, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Grand Plaza", city: "Hazaribagh", price: 1600, rating: 3.4, amenities: ["WiFi", "AC", "Parking"] },

  // Other cities
  { name: "Hotel Rajhans", city: "Giridih", price: 1800, rating: 3.7, amenities: ["WiFi", "AC", "Restaurant"] },
  { name: "Hotel Shiva", city: "Dumka", price: 1400, rating: 3.3, amenities: ["WiFi", "AC", "Parking"] },
  { name: "Hotel Palamau", city: "Palamau", price: 1200, rating: 3.2, amenities: ["WiFi", "AC", "Parking"] }
];

// Transportation options
const transportation: Transport[] = [
  { type: "Car", mode: "Private Car", costPerKm: 8, capacity: 4, comfort: "High", flexibility: "Full" },
  { type: "Taxi", mode: "Taxi/ Cab", costPerKm: 12, capacity: 4, comfort: "Medium", flexibility: "High" },
  { type: "Bus", mode: "Public Bus", costPerKm: 2, capacity: 40, comfort: "Low", flexibility: "Limited" },
  { type: "Auto", mode: "Auto Rickshaw", costPerKm: 15, capacity: 3, comfort: "Low", flexibility: "High" },
  { type: "Train", mode: "Train", costPerKm: 1.5, capacity: 200, comfort: "Medium", flexibility: "Limited" }
];

// Weather data for different cities in Jharkhand
const weatherData: Record<string, WeatherData> = {
  "Ranchi": {
    current: { temp: 22, condition: "Partly Cloudy", humidity: 65, windSpeed: 12 },
    monthly: {
      "January": { avgTemp: 16, rainfall: 15, best: true },
      "February": { avgTemp: 19, rainfall: 20, best: true },
      "March": { avgTemp: 24, rainfall: 25, best: true },
      "April": { avgTemp: 29, rainfall: 30, good: true },
      "May": { avgTemp: 32, rainfall: 45, avoid: true },
      "June": { avgTemp: 30, rainfall: 200, monsoon: true },
      "July": { avgTemp: 27, rainfall: 320, monsoon: true },
      "August": { avgTemp: 27, rainfall: 290, monsoon: true },
      "September": { avgTemp: 26, rainfall: 180, good: true },
      "October": { avgTemp: 24, rainfall: 45, best: true },
      "November": { avgTemp: 20, rainfall: 15, best: true },
      "December": { avgTemp: 17, rainfall: 10, best: true }
    }
  },
  "Jamshedpur": {
    current: { temp: 24, condition: "Sunny", humidity: 58, windSpeed: 10 },
    monthly: {
      "January": { avgTemp: 18, rainfall: 12, best: true },
      "February": { avgTemp: 21, rainfall: 18, best: true },
      "March": { avgTemp: 26, rainfall: 22, best: true },
      "April": { avgTemp: 31, rainfall: 28, good: true },
      "May": { avgTemp: 34, rainfall: 42, avoid: true },
      "June": { avgTemp: 32, rainfall: 180, monsoon: true },
      "July": { avgTemp: 29, rainfall: 300, monsoon: true },
      "August": { avgTemp: 29, rainfall: 280, monsoon: true },
      "September": { avgTemp: 28, rainfall: 170, good: true },
      "October": { avgTemp: 26, rainfall: 40, best: true },
      "November": { avgTemp: 22, rainfall: 12, best: true },
      "December": { avgTemp: 19, rainfall: 8, best: true }
    }
  },
  "Dhanbad": {
    current: { temp: 25, condition: "Hazy", humidity: 62, windSpeed: 8 },
    monthly: {
      "January": { avgTemp: 17, rainfall: 14, best: true },
      "February": { avgTemp: 20, rainfall: 19, best: true },
      "March": { avgTemp: 25, rainfall: 24, best: true },
      "April": { avgTemp: 30, rainfall: 32, good: true },
      "May": { avgTemp: 33, rainfall: 48, avoid: true },
      "June": { avgTemp: 31, rainfall: 190, monsoon: true },
      "July": { avgTemp: 28, rainfall: 310, monsoon: true },
      "August": { avgTemp: 28, rainfall: 295, monsoon: true },
      "September": { avgTemp: 27, rainfall: 175, good: true },
      "October": { avgTemp: 25, rainfall: 42, best: true },
      "November": { avgTemp: 21, rainfall: 16, best: true },
      "December": { avgTemp: 18, rainfall: 11, best: true }
    }
  },
  "Bokaro": {
    current: { temp: 23, condition: "Clear", humidity: 60, windSpeed: 11 },
    monthly: {
      "January": { avgTemp: 16, rainfall: 13, best: true },
      "February": { avgTemp: 19, rainfall: 17, best: true },
      "March": { avgTemp: 24, rainfall: 23, best: true },
      "April": { avgTemp: 29, rainfall: 29, good: true },
      "May": { avgTemp: 32, rainfall: 44, avoid: true },
      "June": { avgTemp: 30, rainfall: 185, monsoon: true },
      "July": { avgTemp: 27, rainfall: 305, monsoon: true },
      "August": { avgTemp: 27, rainfall: 285, monsoon: true },
      "September": { avgTemp: 26, rainfall: 172, good: true },
      "October": { avgTemp: 24, rainfall: 41, best: true },
      "November": { avgTemp: 20, rainfall: 14, best: true },
      "December": { avgTemp: 17, rainfall: 9, best: true }
    }
  }
};

// Real-time price data for hotels
const hotelPriceUpdates = {
  "Ranchi": {
    "Hotel Radisson Blu Ranchi": { currentPrice: 4500, trend: "stable", platform: "MakeMyTrip" },
    "Hotel Chanakya BNR": { currentPrice: 3500, trend: "down", platform: "Booking.com" },
    "Hotel Yuvraj Palace": { currentPrice: 2500, trend: "stable", platform: "MakeMyTrip" },
    "Hotel Capitol Hill": { currentPrice: 2000, trend: "up", platform: "Goibibo" }
  },
  "Jamshedpur": {
    "The Sonnet Jamshedpur": { currentPrice: 4000, trend: "stable", platform: "MakeMyTrip" },
    "Hotel Alcor": { currentPrice: 3000, trend: "down", platform: "Booking.com" },
    "Hotel Sitara": { currentPrice: 2200, trend: "stable", platform: "Goibibo" }
  },
  "Dhanbad": {
    "Hotel Ashirwad": { currentPrice: 2800, trend: "up", platform: "MakeMyTrip" },
    "Hotel Pinnacle": { currentPrice: 2000, trend: "stable", platform: "Booking.com" }
  },
  "Bokaro": {
    "Hotel Bokaro International": { currentPrice: 2500, trend: "stable", platform: "MakeMyTrip" },
    "Hotel Green Park": { currentPrice: 1800, trend: "down", platform: "Goibibo" }
  }
};

// Local cuisine data
const localCuisine = {
  "Ranchi": [
    { name: "Dhuska", type: "Snack", price: 30, description: "Deep-fried rice flour pancake", mustTry: true },
    { name: "Litti Chokha", type: "Main", price: 80, description: "Traditional stuffed wheat balls with mashed vegetables", mustTry: true },
    { name: "Thekua", type: "Sweet", price: 40, description: "Dry sweet made from wheat flour", mustTry: false },
    { name: "Pua", type: "Sweet", price: 35, description: "Sweet pancake made from rice flour", mustTry: false }
  ],
  "Jamshedpur": [
    { name: "Handia", type: "Drink", price: 50, description: "Traditional rice beer", mustTry: true },
    { name: "Chilka Roti", type: "Main", price: 60, description: "Rice flour flatbread with herbs", mustTry: true },
    { name: "Arsa", type: "Sweet", price: 45, description: "Traditional sweet made from rice", mustTry: false }
  ],
  "Dhanbad": [
    { name: "Khadha", type: "Main", price: 90, description: "Spicy vegetable curry with local spices", mustTry: true },
    { name: "Malpua", type: "Sweet", price: 40, description: "Sweet pancake soaked in sugar syrup", mustTry: true }
  ],
  "Bokaro": [
    { name: "Pitha", type: "Snack", price: 35, description: "Rice flour dumplings with sweet filling", mustTry: true },
    { name: "Gupchup", type: "Snack", price: 20, description: "Crispy hollow puris with spiced water", mustTry: true }
  ]
};

// Crowd prediction data
const crowdData = {
  "Lodh Falls": {
    peak: "10 AM - 2 PM",
    bestTime: "6 AM - 9 AM",
    crowdLevel: "High",
    holidays: ["Diwali", "Holi", "Durga Puja"]
  },
  "Baba Baidyanath Temple": {
    peak: "5 AM - 8 AM, 6 PM - 9 PM",
    bestTime: "11 AM - 2 PM",
    crowdLevel: "Very High",
    holidays: ["Shravan Month", "Maha Shivaratri"]
  },
  "Dalma Wildlife Sanctuary": {
    peak: "9 AM - 12 PM",
    bestTime: "6 AM - 8 AM",
    crowdLevel: "Medium",
    holidays: ["Weekends", "Summer Vacation"]
  },
  "State Museum Ranchi": {
    peak: "11 AM - 3 PM",
    bestTime: "9 AM - 11 AM",
    crowdLevel: "Medium",
    holidays: ["School Holidays", "Weekends"]
  }
};


function AIPlannerContent() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [preferences, setPreferences] = useState<PreferenceState>({
    travelerType: "",
    numberOfPeople: 1,
    interests: [],
    budget: "",
    duration: "",
    specialRequirements: ""
  });
  const [generatedItinerary, setGeneratedItinerary] = useState<Itinerary | null>(null);
  const [allDestinations, setAllDestinations] = useState<Destination[]>([]);
  const [allArtisans, setAllArtisans] = useState<Artisan[]>([]);
  const [allGuides, setAllGuides] = useState<Guide[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [selectedDestinations, setSelectedDestinations] = useState<Destination[]>([]);
  const [dayByDayPlan, setDayByDayPlan] = useState<any | null>(null);
  const [selectedTransport, setSelectedTransport] = useState<string>("Car");
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);

  // Enhanced features state
  const [weatherInfo, setWeatherInfo] = useState<any>(null);
  const [priceUpdates, setPriceUpdates] = useState<any>(null);
  const [mealPlan, setMealPlan] = useState<any[] | null>(null);
  const [crowdInfo, setCrowdInfo] = useState<any>(null);
  const [alternativeRoutes, setAlternativeRoutes] = useState<any[] | null>(null);
  const [showWeather, setShowWeather] = useState<boolean>(false);
  const [showPrices, setShowPrices] = useState<boolean>(false);
  const [showMeals, setShowMeals] = useState<boolean>(false);
  const [showCrowd, setShowCrowd] = useState<boolean>(false);
  const [showAlternatives, setShowAlternatives] = useState<boolean>(false);
  const [hotelStrategy, setHotelStrategy] = useState<string>("base"); // "base" or "daily"

  // Sharing state
  const searchParams = useSearchParams();
  const [shareId, setShareId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [aiRankedDestinations, setAiRankedDestinations] = useState<any[]>([]);
  const [isRanking, setIsRanking] = useState<boolean>(false);
  const [geoLayers, setGeoLayers] = useState<any[]>([]);
  const [vrPreviewSite, setVrPreviewSite] = useState<string | null>(null);
  const [isVrOpen, setIsVrOpen] = useState(false);

  useEffect(() => {
    const fetchPlannerData = async () => {
      try {
        const [destRes, artRes, guideRes, geoRes] = await Promise.all([
          fetch("/api/destinations"),
          fetch("/api/artisans"),
          fetch("/api/guides"),
          fetch("/api/geolayers")
        ]);

        if (destRes.ok) setAllDestinations(await destRes.json());
        if (artRes.ok) setAllArtisans(await artRes.json());
        if (guideRes.ok) setAllGuides(await guideRes.json());
        if (geoRes.ok) {
          const data = await geoRes.json();
          setGeoLayers(data.layers || []);
        }
      } catch (error) {
        console.error("Error fetching planner data:", error);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchPlannerData();
  }, []);

  // Load shared trip if shareId exists in URL
  useEffect(() => {
    const tripId = searchParams.get("shareId");
    if (tripId) {
      const loadSharedTrip = async () => {
        setIsLoadingData(true);
        try {
          const res = await fetch(`/api/itineraries/${tripId}`);
          if (res.ok) {
            const trip = await res.json();
            const tripData = JSON.parse(trip.data);

            // Restore state from trip data
            setPreferences(tripData.preferences);
            setGeneratedItinerary(tripData.generatedItinerary);
            setSelectedDestinations(tripData.selectedDestinations);
            setDayByDayPlan(tripData.dayByDayPlan);
            setSelectedTransport(tripData.selectedTransport);
            setShareId(trip.shareId);

            // Jump to the result step
            setCurrentStep(7);
            toast.success("Shared journey loaded successfully!");
          } else {
            toast.error("Could not load the shared journey.");
          }
        } catch (error) {
          console.error("Error loading shared trip:", error);
        } finally {
          setIsLoadingData(false);
        }
      };
      loadSharedTrip();
    }
  }, [searchParams]);

  // Handle transport change and update plan costs dynamically
  useEffect(() => {
    if (dayByDayPlan && selectedTransport !== dayByDayPlan.selectedTransport) {
      const transportOption = transportation.find(t => t.type === selectedTransport) || transportation[0];

      const updatedPlans = dayByDayPlan.plans.map(plan => {
        // Recalculate transport segments
        const updatedTransport = plan.transportation.map((seg: any) => ({
          ...seg,
          mode: transportOption.mode,
          cost: Math.round(seg.distance * transportOption.costPerKm)
        }));

        // Recalculate total transport cost for the day
        const totalTransportCost = updatedTransport.reduce((sum: number, t: any) => sum + t.cost, 0);

        // Activity cost and hotel cost remain the same
        const activityCost = plan.destinations.reduce((sum: number, dest: any) => {
          if (dest.fee === "Free") return sum;
          const match = dest.fee.toString().match(/(\d+)/);
          return sum + (match ? parseInt(match[1]) : 0);
        }, 0);

        const newDayCost = (plan.hotel.price + totalTransportCost + activityCost) * (preferences.numberOfPeople || 1);
        const newCostPerPerson = (preferences.numberOfPeople || 1) > 1 ? Math.round(newDayCost / (preferences.numberOfPeople || 1)) : 0;
        const hotelPricePerPerson = (preferences.numberOfPeople || 1) > 1 ? Math.round(plan.hotel.price / (preferences.numberOfPeople || 1)) : 0;

        return {
          ...plan,
          hotel: {
            ...plan.hotel,
            pricePerPerson: hotelPricePerPerson
          },
          transportation: updatedTransport,
          estimatedDayCost: newDayCost,
          costPerPerson: newCostPerPerson
        };
      });

      setDayByDayPlan({
        ...dayByDayPlan,
        plans: updatedPlans,
        selectedTransport: selectedTransport,
        transportMode: transportOption.mode
      });
    }
  }, [selectedTransport, dayByDayPlan, preferences.numberOfPeople]);

  const travelerTypes = [
    { id: "solo", label: "Solo Traveler", icon: <Users className="h-5 w-5" />, defaultPeople: 1 },
    { id: "couple", label: "Couple", icon: <Heart className="h-5 w-5" />, defaultPeople: 2 },
    { id: "family", label: "Family", icon: <Users className="h-5 w-5" />, defaultPeople: 4 },
    { id: "group", label: "Group", icon: <Users className="h-5 w-5" />, defaultPeople: 6 }
  ];

  const interestOptions = [
    { id: "culture", label: "Cultural Heritage", icon: <Globe className="h-5 w-5" /> },
    { id: "nature", label: "Nature & Wildlife", icon: <TreePine className="h-5 w-5" /> },
    { id: "adventure", label: "Adventure", icon: <Target className="h-5 w-5" /> },
    { id: "spiritual", label: "Spiritual", icon: <Star className="h-5 w-5" /> },
    { id: "crafts", label: "Traditional Crafts", icon: <Shield className="h-5 w-5" /> },
    { id: "food", label: "Local Cuisine", icon: <Heart className="h-5 w-5" /> }
  ];

  const budgetOptions = [
    { id: "budget", label: "Budget (Under ₹2000/day)", range: "₹1000-2000" },
    { id: "mid", label: "Mid-range (₹2000-5000/day)", range: "₹2000-5000" },
    { id: "luxury", label: "Luxury (Above ₹5000/day)", range: "₹5000+" }
  ];

  const durationOptions = [
    { id: "1day", label: "1 Day", icon: <Clock className="h-5 w-5" /> },
    { id: "2days", label: "2-3 Days", icon: <Clock className="h-5 w-5" /> },
    { id: "week", label: "1 Week", icon: <Clock className="h-5 w-5" /> },
    { id: "extended", label: "Extended Stay", icon: <Clock className="h-5 w-5" /> }
  ];

  const handleInterestToggle = (interestId: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleDestinationSelect = (destination: Destination) => {
    setSelectedDestinations(prev => {
      const isSelected = prev.some(dest => dest.name === destination.name);
      if (isSelected) {
        return prev.filter(dest => dest.name !== destination.name);
      } else {
        return [...prev, destination];
      }
    });
  };

  const calculateBudget = (destinations: Destination[], budgetLevel: string) => {
    const baseFees = destinations.reduce((sum, dest) => {
      if (dest.fee === "Free") return sum;
      const feeMatch = dest.fee.match(/(\d+)/);
      if (feeMatch) return sum + parseInt(feeMatch[1]);
      return sum;
    }, 0);

    const multiplier: { [key: string]: number } = {
      budget: 1500,
      mid: 3500,
      luxury: 6000
    };

    return (baseFees + (multiplier[budgetLevel] || 2500)) * preferences.numberOfPeople;
  };

  const generateHighlights = (destinations: Destination[], interests: string[]) => {
    const highlights: string[] = [];

    if (interests.includes("culture")) {
      highlights.push("Ancient temples and tribal heritage sites");
    }
    if (interests.includes("nature")) {
      highlights.push("Serene waterfalls and lush forests");
    }
    if (interests.includes("adventure")) {
      highlights.push("Thrilling trekking and outdoor activities");
    }
    if (interests.includes("spiritual")) {
      highlights.push("Sacred pilgrimages and spiritual retreats");
    }

    // Add destination-specific highlights
    const hasWaterfall = destinations.some(dest => dest.category === "Waterfall");
    const hasTemple = destinations.some(dest => dest.category === "Temple");
    const hasWildlife = destinations.some(dest => dest.category === "Wildlife Sanctuary");

    if (hasWaterfall) highlights.push("Majestic waterfalls of Jharkhand");
    if (hasTemple) highlights.push("Ancient temples with rich history");
    if (hasWildlife) highlights.push("Wildlife sanctuary experiences");

    return highlights.slice(0, 4);
  };

  // AI Ranking Algorithm
  const rankDestinations = (destinations, preferences) => {
    return destinations.map(dest => {
      let score = 0;

      // Interest-based scoring
      const categoryMap = {
        culture: ["Historic", "Temple", "Museum"],
        nature: ["Wildlife Sanctuary", "Lake", "Hill", "Hill Station"],
        adventure: ["Waterfall", "Hill", "Dam"],
        spiritual: ["Temple", "Historic"],
        crafts: ["Historic", "Temple"],
        food: ["Town"]
      };

      preferences.interests.forEach(interest => {
        const categories = categoryMap[interest] || [];
        if (categories.includes(dest.category)) {
          score += 10;
        }
      });

      // Budget-based scoring
      const feeValue = dest.fee === "Free" ? 0 : parseInt(dest.fee.split(" ")[0]) || 0;
      if (preferences.budget === "budget" && feeValue <= 10) score += 8;
      if (preferences.budget === "mid" && feeValue <= 50) score += 8;
      if (preferences.budget === "luxury") score += 5;

      // Traveler type scoring
      if (preferences.travelerType === "family") {
        if (["Park", "Zoo", "Lake"].includes(dest.category)) score += 5;
      }
      if (preferences.travelerType === "solo" || preferences.travelerType === "couple") {
        if (["Temple", "Hill Station", "Waterfall"].includes(dest.category)) score += 5;
      }
      if (preferences.travelerType === "group") {
        if (["Historic", "Wildlife Sanctuary", "Dam"].includes(dest.category)) score += 5;
      }

      // Special requirements scoring
      if (preferences.specialRequirements) {
        const keywords = preferences.specialRequirements.toLowerCase();
        if (keywords.includes("temple") && dest.category === "Temple") score += 7;
        if (keywords.includes("water") && ["Waterfall", "Lake", "Dam"].includes(dest.category)) score += 7;
        if (keywords.includes("nature") && ["Wildlife Sanctuary", "Hill", "Lake"].includes(dest.category)) score += 7;
        if (keywords.includes("adventure") && ["Waterfall", "Hill"].includes(dest.category)) score += 7;
      }

      return { ...dest, score };
    }).sort((a, b) => b.score - a.score);
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    // Basic Euclidean distance converted to km (approximate for Jharkhand's scale)
    const x = (lon2 - lon1) * Math.cos((lat1 + lat2) / 2);
    const y = lat2 - lat1;
    return Math.sqrt(x * x + y * y) * 111; // 1 degree is roughly 111km
  };

  const getNearbyExperts = (selectedDests: Destination[]) => {
    const visitedCities = [...new Set(selectedDests.map(d => d.city))];
    const nearbyArtisans = allArtisans.filter(a => visitedCities.includes(a.village) || visitedCities.includes(a.village)); // Simple match for now
    const nearbyGuides = allGuides.filter(g => visitedCities.includes(g.location));
    return { artisans: nearbyArtisans, guides: nearbyGuides };
  };

  const generateItinerary = async () => {
    if (!preferences.travelerType || !preferences.budget || !preferences.duration) {
      alert("Please complete all required fields before generating your journey.");
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...preferences,
          destinations: allDestinations.slice(0, 50) // Send a subset to avoid token limits
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch plan");

      const aiPlan = await response.json();

      // Map AI plan to existing state structure if possible, or create a new one
      const itinerary = {
        title: aiPlan.title,
        description: aiPlan.description,
        preferences,
        destinations: selectedDestinations, // Fallback
        estimatedBudget: aiPlan.totalEstimatedCost,
        bestTime: "October to March",
        totalDuration: preferences.duration,
        highlights: aiPlan.highlights,
        days: aiPlan.days,
        enhancedFeatures: {
          weather: {},
          prices: {},
          meals: aiPlan.mealPlan || [],
          routes: [],
          hotelStrategies: "base"
        }
      };

      setGeneratedItinerary(itinerary);

      // Call AI Ranking API in parallel or after
      setIsRanking(true);
      try {
        const rankResponse = await fetch("/api/rank", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            preferences,
            destinations: allDestinations.slice(0, 40)
          })
        });

        if (rankResponse.ok) {
          const rankings = await rankResponse.json();
          // Merge rankings with actual destination data
          const merged = rankings.map((r: any) => {
            const dest = allDestinations.find(d => d.id === r.id);
            if (dest) {
              return { ...dest, score: r.matchScore, matchReason: r.matchReason };
            }
            return null;
          }).filter(Boolean);

          setAiRankedDestinations(merged);
        } else {
          // Fallback to local ranking if API fails
          const localRanked = rankDestinations(allDestinations, preferences).slice(0, 15);
          setAiRankedDestinations(localRanked);
        }
      } catch (err) {
        console.error("Ranking error:", err);
        const localRanked = rankDestinations(allDestinations, preferences).slice(0, 15);
        setAiRankedDestinations(localRanked);
      } finally {
        setIsRanking(false);
      }

      setCurrentStep(6);
    } catch (error: any) {
      console.error("Error generating itinerary:", error);
      const errorMessage = error.message || "An unexpected error occurred while weaving your journey.";
      alert(`Journey Weaving Interrupted: ${errorMessage}\n\nHint: Ensure your API key is correctly set in the .env file and that your internet connection is stable.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateDayByDayPlan = async () => {
    if (selectedDestinations.length === 0) {
      alert("Please select at least one destination for your journey.");
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 1500));

      const durationMap: { [key: string]: number } = {
        "1day": 1,
        "2days": 2,
        "week": 7,
        "extended": 10
      };

      const numDays = durationMap[preferences.duration] || 2;
      const transportOption = transportation.find(t => t.type === selectedTransport) || transportation[0];

      // Group destinations by city for efficient planning
      const destinationsByCity: Record<string, Destination[]> = {};
      selectedDestinations.forEach(dest => {
        if (!destinationsByCity[dest.city]) {
          destinationsByCity[dest.city] = [];
        }
        destinationsByCity[dest.city].push(dest);
      });

      const cities = Object.keys(destinationsByCity);
      const dayPlans: any[] = [];

      for (let day = 1; day <= numDays; day++) {
        const cityIndex = (day - 1) % cities.length;
        const currentCity = cities[cityIndex];
        const cityDestinations = destinationsByCity[currentCity] || [];

        // Get hotels for the current city
        const cityHotels = hotels.filter(h => h.city === currentCity);
        const selectedHotel = cityHotels.length > 0 ? cityHotels[0] : hotels[0];

        // Plan 2-3 destinations per day
        const dayDestinations = cityDestinations.slice(0, Math.min(3, cityDestinations.length));

        // Calculate distances and transportation costs
        let totalDistance = 0;
        const transportDetails: any[] = [];

        for (let i = 0; i < dayDestinations.length; i++) {
          let distance = 0;
          if (i === 0) {
            // Approximate distance from city center/hotel to first site
            distance = 5 + Math.random() * 10;
          } else {
            // Real distance based on DB coordinates
            const prev = dayDestinations[i - 1];
            const curr = dayDestinations[i];
            distance = calculateDistance(prev.latitude, prev.longitude, curr.latitude, curr.longitude);
            // Add factor for road winding (usually 1.3x to 1.5x)
            distance = Math.max(2, distance * 1.4);
          }
          totalDistance += distance;

          const transportCost = Math.round(distance * transportOption.costPerKm);
          transportDetails.push({
            from: i === 0 ? selectedHotel.name : dayDestinations[i - 1].name,
            to: dayDestinations[i].name,
            mode: transportOption.mode,
            duration: `${Math.round(distance / 30)} mins`,
            cost: transportCost,
            distance: distance
          });
        }

        // Calculate day cost
        const hotelCost = selectedHotel.price;
        const transportCost = transportDetails.reduce((sum: number, t: any) => sum + t.cost, 0);
        const activityCost = dayDestinations.reduce((sum: number, dest: Destination) => {
          if (dest.fee === "Free") return sum;
          const match = dest.fee.match(/(\d+)/);
          return sum + (match ? parseInt(match[1]) : 0);
        }, 0);

        const estimatedDayCost = (hotelCost + transportCost + activityCost) * preferences.numberOfPeople;
        const costPerPerson = preferences.numberOfPeople > 1 ? Math.round(estimatedDayCost / preferences.numberOfPeople) : 0;
        const hotelPricePerPerson = preferences.numberOfPeople > 1 ? Math.round(selectedHotel.price / preferences.numberOfPeople) : 0;

        // Generate date for the day
        const startDate = new Date();
        const currentDate = new Date(startDate.getTime() + (day - 1) * 24 * 60 * 60 * 1000);
        const dateStr = currentDate.toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });

        dayPlans.push({
          day,
          city: currentCity || "Unknown",
          date: dateStr,
          hotel: {
            ...selectedHotel,
            checkIn: day === 1 ? "12:00 PM" : "2:00 PM",
            checkOut: "11:00 AM",
            pricePerPerson: hotelPricePerPerson
          },
          destinations: dayDestinations.map((dest, index) => ({
            ...dest,
            visitTime: `${9 + index * 2}:00 AM - ${11 + index * 2}:00 AM`
          })),
          transportation: transportDetails,
          estimatedDayCost,
          costPerPerson
        });
      }

      setDayByDayPlan({
        plans: dayPlans,
        selectedTransport: selectedTransport,
        transportMode: transportation.find(t => t.type === selectedTransport)?.mode || selectedTransport
      });
      setCurrentStep(7);
    } catch (error) {
      console.error("Error generating day-by-day plan:", error);
      alert("There was an error creating your detailed journey. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Sharing Logic
  const handleShareJourney = async () => {
    if (!generatedItinerary || !dayByDayPlan) return;

    setIsSaving(true);
    try {
      const tripData = {
        preferences,
        generatedItinerary,
        selectedDestinations,
        dayByDayPlan,
        selectedTransport
      };

      const res = await fetch("/api/itineraries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: generatedItinerary.title,
          data: JSON.stringify(tripData),
          summary: generatedItinerary.description
        })
      });

      if (res.ok) {
        const savedTrip = await res.json();
        setShareId(savedTrip.shareId);

        // Construct share URL
        const shareUrl = `${window.location.origin}${window.location.pathname}?shareId=${savedTrip.shareId}`;
        await navigator.clipboard.writeText(shareUrl);

        setCopied(true);
        toast.success("Journey link copied to clipboard!");
        setTimeout(() => setCopied(false), 3000);
      } else {
        toast.error("Failed to save journey for sharing.");
      }
    } catch (error) {
      console.error("Error sharing journey:", error);
      toast.error("An error occurred while sharing.");
    } finally {
      setIsSaving(false);
    }
  };

  const getWeatherIcon = (condition: string) => {
    const SunIcon = Sun as any;
    const CloudSunIcon = CloudSun as any;
    const CloudIcon = Cloud as any;
    const CloudRainIcon = CloudRain as any;

    const iconMap: Record<string, React.ReactNode> = {
      "Sunny": <SunIcon className="h-4 w-4" />,
      "Partly Cloudy": <CloudSunIcon className="h-4 w-4" />,
      "Cloudy": <CloudIcon className="h-4 w-4" />,
      "Rain": <CloudRainIcon className="h-4 w-4" />,
      "Hazy": <CloudIcon className="h-4 w-4" />,
      "Clear": <SunIcon className="h-4 w-4" />
    };
    return iconMap[condition] || <CloudSunIcon className="h-4 w-4" />;
  };

  const getWeatherRecommendations = (destinations: Destination[], month: string) => {
    const recommendations: string[] = [];

    destinations.forEach(dest => {
      const cityWeather = weatherData[dest.city];
      if (cityWeather && cityWeather.monthly[month]) {
        const weather = cityWeather.monthly[month];
        let recommendation = "";

        if (weather.best) {
          recommendation = `${dest.name}: Perfect weather in ${month} (${weather.avgTemp}°C)`;
        } else if (weather.monsoon) {
          recommendation = `${dest.name}: Monsoon season in ${month} (${weather.rainfall}mm rain) - waterfalls at peak flow`;
        }

        if (recommendation) {
          recommendations.push(recommendation);
        }
      }
    });

    return recommendations;
  };

  const getOptimalMonths = (destinations: Destination[]): string[] => {
    const monthScores: Record<string, number> = {};

    destinations.forEach(dest => {
      const cityWeather = weatherData[dest.city];
      if (cityWeather) {
        Object.entries(cityWeather.monthly).forEach(([month, weather]) => {
          if (!monthScores[month]) monthScores[month] = 0;
          const w = weather as WeatherDetail;
          if (w.best) monthScores[month] += 3;
          else if (w.good) monthScores[month] += 2;
          else if (w.monsoon && dest.category === "Waterfall") monthScores[month] += 2;
          else if (w.avoid) monthScores[month] -= 1;
        });
      }
    });

    return Object.entries(monthScores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([month]) => month);
  };

  const updateHotelPrices = (cityHotels: Hotel[], city: string) => {
    return cityHotels.map(hotel => {
      const priceUpdate = hotelPriceUpdates[city]?.[hotel.name];
      if (priceUpdate) {
        return {
          ...hotel,
          currentPrice: priceUpdate.currentPrice,
          priceTrend: priceUpdate.trend,
          bookingPlatform: priceUpdate.platform
        };
      }
      return hotel;
    });
  };

  const generateMealPlan = (destinations: Destination[], budget: string) => {
    const mealPlan: MealPlanItem[] = [];
    // Define a map for budget levels to estimated costs
    const budgetToCostMap: Record<string, number> = {
      "budget": 400,
      "mid": 800,
      "luxury": 1500
    };

    // Group destinations by city to avoid duplicate meal plans for the same city
    const uniqueCities = [...new Set(destinations.map(dest => dest.city))];

    uniqueCities.forEach(city => {
      const cityCuisine = localCuisine[city];
      if (cityCuisine) {
        const meals: MealDetails = {
          breakfast: cityCuisine.find(item => item.type === "Snack") || cityCuisine[0],
          lunch: cityCuisine.find(item => item.type === "Main") || cityCuisine[1],
          dinner: cityCuisine.find(item => item.type === "Main") || cityCuisine[1],
          snacks: cityCuisine.filter(item => item.type === "Snack" || item.type === "Sweet")
        };

        mealPlan.push({
          city: city,
          meals,
          estimatedCost: (meals.breakfast?.price || 30) + (meals.lunch?.price || 80) + (meals.dinner?.price || 90)
        });
      }
    });

    return mealPlan;
  };

  const getCrowdPrediction = (destinationName: string) => {
    return (crowdData as any)[destinationName] || {
      peak: "10 AM - 4 PM",
      bestTime: "8 AM - 10 AM",
      crowdLevel: "Medium",
      holidays: ["Weekends", "Public Holidays"]
    };
  };

  const generateAlternativeRoutes = (destinations: Destination[], transportType: string) => {
    const routes: any[] = [];
    const tOpt = transportation.find(t => t.type === transportType) || transportation[0];

    // Route 1: Fastest Route (by distance)
    const fastestRoute = {
      name: "Fastest Route",
      description: "Shortest distance, minimum travel time",
      totalDistance: Math.round(destinations.length * 25),
      totalTime: `${Math.round(destinations.length * 1.5)} hours`,
      totalCost: Math.round(destinations.length * 25 * tOpt.costPerKm),
      highlights: ["Quick visits", "Efficient planning", "More destinations covered"]
    };

    // Route 2: Scenic Route
    const scenicRoute = {
      name: "Scenic Route",
      description: "Beautiful landscapes, leisurely pace",
      totalDistance: Math.round(destinations.length * 35),
      totalTime: `${Math.round(destinations.length * 2.5)} hours`,
      totalCost: Math.round(destinations.length * 35 * tOpt.costPerKm),
      highlights: ["Scenic stops", "Photo opportunities", "Cultural experiences"]
    };

    // Route 3: Budget Route
    const busOpt = transportation.find(t => t.type === "Bus") || transportation[0];
    const budgetRoute = {
      name: "Budget Route",
      description: "Cost-effective with public transport",
      totalDistance: Math.round(destinations.length * 30),
      totalTime: `${Math.round(destinations.length * 2)} hours`,
      totalCost: Math.round(destinations.length * 30 * busOpt.costPerKm),
      highlights: ["Budget-friendly", "Local transport experience", "Cultural immersion"]
    };

    routes.push(fastestRoute, scenicRoute, budgetRoute);
    return routes;
  };

  const calculateHotelStrategy = (destinations, duration) => {
    const cities = [...new Set(destinations.map(d => d.city))];
    const baseCity = cities[0];

    // Base city strategy
    const baseStrategy = {
      type: "base",
      description: `Stay in ${baseCity} and do day trips`,
      hotels: [hotels.find(h => h.city === baseCity) || hotels[0]],
      totalHotelCost: (hotels.find(h => h.city === baseCity)?.price || 2000) * (duration === "1day" ? 1 : duration === "2days" ? 2 : duration === "week" ? 7 : 10),
      transportCost: cities.length * 500, // Approximate day trip costs
      pros: ["Unpack once", "Familiar surroundings", "Cost-effective for longer stays"],
      cons: ["More daily travel", "Less time at destinations"]
    };

    // Daily hotel changes strategy
    const dailyStrategy = {
      type: "daily",
      description: "Change hotels daily, stay near attractions",
      hotels: cities.map(city => hotels.find(h => h.city === city) || hotels[0]),
      totalHotelCost: cities.reduce((sum: number, city) => sum + (hotels.find(h => h.city === city)?.price || 2000), 0),
      transportCost: cities.length * 200, // Less transport between cities
      pros: ["Less daily travel", "More time at destinations", "Experience multiple cities"],
      cons: ["Packing/unpacking daily", "Higher total cost", "Less settled experience"]
    };

    return { base: baseStrategy, daily: dailyStrategy };
  };

  const downloadItineraryPDF = () => {
    // Simulate PDF download
    const itineraryData = {
      preferences,
      destinations: selectedDestinations,
      dayByDayPlan,
      weatherInfo,
      mealPlan,
      totalBudget: dayByDayPlan?.plans?.reduce((sum, plan) => sum + plan.estimatedDayCost, 0) || 0
    };

    const blob = new Blob([JSON.stringify(itineraryData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jharkhand-itinerary-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const refreshWeatherData = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const cities = [...new Set(selectedDestinations.map(d => d.city))];
    const weatherUpdates = {};

    cities.forEach(city => {
      const cityWeather = weatherData[city];
      if (cityWeather) {
        weatherUpdates[city] = {
          current: cityWeather.current,
          bestMonths: getOptimalMonths(selectedDestinations.filter(d => d.city === city)),
          recommendations: getWeatherRecommendations(selectedDestinations.filter(d => d.city === city), "October")
        };
      }
    });

    setWeatherInfo(weatherUpdates);
    setIsGenerating(false);
  };

  const refreshPriceData = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const cities = [...new Set(selectedDestinations.map(d => d.city))];
    const priceUpdates = {};

    cities.forEach(city => {
      const cityHotels = hotels.filter(h => h.city === city);
      priceUpdates[city] = updateHotelPrices(cityHotels, city);
    });

    setPriceUpdates(priceUpdates);
    setIsGenerating(false);
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      "Historic": <Building className="h-4 w-4" />,
      "Temple": <Star className="h-4 w-4" />,
      "Waterfall": <Waves className="h-4 w-4" />,
      "Wildlife Sanctuary": <TreePine className="h-4 w-4" />,
      "Lake": <Waves className="h-4 w-4" />,
      "Dam": <Building className="h-4 w-4" />,
      "Hill": <Mountain className="h-4 w-4" />,
      "Hill Station": <Mountain className="h-4 w-4" />,
      "Museum": <Camera className="h-4 w-4" />,
      "Park": <TreePine className="h-4 w-4" />,
      "Zoo": <TreePine className="h-4 w-4" />,
      "Town": <Building className="h-4 w-4" />
    };
    return iconMap[category] || <MapPin className="h-4 w-4" />;
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden border-t-emerald-500/20">
            <CardHeader className="text-center pt-10 pb-6">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <Users className="h-8 w-8 text-emerald-400" />
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                WHO ARE YOU,<br />TRAVELER?
              </CardTitle>
              <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                Share your essence so we may weave a journey that mirrors your soul's reflection
              </CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {travelerTypes.map((type) => {
                  const isSelected = preferences.travelerType === type.id;
                  return (
                    <div
                      key={type.id}
                      className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-500 group border-2 ${isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                        : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-emerald-500/30"
                        }`}
                      onClick={() => {
                        setPreferences(prev => ({
                          ...prev,
                          travelerType: type.id,
                          numberOfPeople: type.defaultPeople
                        }));
                      }}
                    >
                      {isSelected && (
                        <div className="absolute top-4 right-4 animate-in zoom-in duration-300">
                          <CheckCircleIcon className="h-6 w-6 text-emerald-400" />
                        </div>
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-4 rounded-2xl mb-4 transition-all duration-500 ${isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-emerald-500/70 group-hover:text-emerald-400'}`}>
                          {type.icon}
                        </div>
                        <div className={`font-black tracking-tight text-lg mb-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>{type.label}</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-100/40">
                          {type.defaultPeople} {type.defaultPeople === 1 ? 'Soul' : 'Souls'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden border-t-emerald-500/20">
            <CardHeader className="text-center pt-10 pb-6">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <Target className="h-8 w-8 text-emerald-400" />
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                WHAT CALLS TO<br />YOUR SOUL?
              </CardTitle>
              <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                Which resonances of the land stir the spirit within? (Select all that call)
              </CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-12">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {interestOptions.map((interest) => {
                  const isSelected = preferences.interests.includes(interest.id);
                  return (
                    <div
                      key={interest.id}
                      className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-500 group border-2 ${isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                        : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-emerald-500/30"
                        }`}
                      onClick={() => handleInterestToggle(interest.id)}
                    >
                      {isSelected && (
                        <div className="absolute top-4 right-4 animate-in zoom-in duration-300">
                          <div className="bg-emerald-500 rounded-full p-0.5">
                            <CheckIcon className="h-4 w-4 text-[#051109]" />
                          </div>
                        </div>
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-4 rounded-2xl mb-4 transition-all duration-500 ${isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-emerald-500/70 group-hover:text-emerald-400'}`}>
                          {interest.icon}
                        </div>
                        <div className={`font-black tracking-tight text-lg ${isSelected ? 'text-white' : 'text-slate-300'}`}>{interest.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden border-t-emerald-500/20">
            <CardHeader className="text-center pt-10 pb-6">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <DollarSign className="h-8 w-8 text-emerald-400" />
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                ENERGY<br />EXCHANGE
              </CardTitle>
              <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                Select your preferred daily contribution tier for this tribal odyssey
              </CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {budgetOptions.map((budget) => {
                  const isSelected = preferences.budget === budget.id;
                  return (
                    <div
                      key={budget.id}
                      className={`relative p-10 rounded-3xl cursor-pointer transition-all duration-500 group border-2 ${isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.25)] scale-105 z-10"
                        : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-emerald-500/30"
                        }`}
                      onClick={() => setPreferences(prev => ({ ...prev, budget: budget.id }))}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-5 rounded-2xl mb-6 shadow-xl transition-all duration-500 ${isSelected ? 'bg-emerald-500 text-[#051109]' : 'bg-white/5 text-emerald-500'}`}>
                          {budget.id === "budget" && <Leaf className="h-10 w-10" />}
                          {budget.id === "mid" && <Star className="h-10 w-10" />}
                          {budget.id === "luxury" && <Sparkles className="h-10 w-10" />}
                        </div>
                        <div className={`font-black tracking-tight text-xl mb-3 ${isSelected ? 'text-white' : 'text-white/80'}`}>{budget.label}</div>
                        <div className={`text-2xl font-black mb-1 ${isSelected ? 'text-emerald-400' : 'text-emerald-400/60'}`}>{budget.range}</div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Exchange Level</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden border-t-emerald-500/20">
            <CardHeader className="text-center pt-10 pb-6">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <Calendar className="h-8 w-8 text-emerald-400" />
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                TEMPORAL<br />DEPTH
              </CardTitle>
              <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                How many rotations of the sun will you spend within our sacred boundaries?
              </CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {durationOptions.map((duration) => {
                  const isSelected = preferences.duration === duration.id;
                  return (
                    <div
                      key={duration.id}
                      className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-500 group border-2 ${isSelected
                        ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                        : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-emerald-500/30"
                        }`}
                      onClick={() => setPreferences(prev => ({ ...prev, duration: duration.id }))}
                    >
                      {isSelected && (
                        <div className="absolute top-4 right-4 animate-in zoom-in duration-300">
                          <CheckCircleIcon className="h-6 w-6 text-emerald-400" />
                        </div>
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-4 rounded-2xl mb-4 transition-all duration-500 ${isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-emerald-500/70 group-hover:text-emerald-400'}`}>
                          {duration.icon}
                        </div>
                        <div className={`font-black tracking-tight text-lg ${isSelected ? 'text-white' : 'text-slate-300'}`}>{duration.label}</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-100/40 mt-1">Duration</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );

      case 5:
        return (
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden border-t-emerald-500/20">
            <CardHeader className="text-center pt-10 pb-6">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <MessageSquare className="h-8 w-8 text-emerald-400" />
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                DREAMS &<br />PORTENTS
              </CardTitle>
              <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                What special wishes or requirements do you carry for this sacred passage?
              </CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-12">
              <div className="space-y-6">
                <div className="relative">
                  <Label htmlFor="requirements" className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] mb-3 block">
                    Your Special Invitations
                  </Label>
                  <div className="relative group">
                    <Textarea
                      id="requirements"
                      placeholder="Share your deepest desires... specific rituals, hidden gems, or any special care you need to make your journey eternal..."
                      value={preferences.specialRequirements}
                      onChange={(e) => setPreferences(prev => ({ ...prev, specialRequirements: e.target.value }))}
                      className="min-h-[200px] bg-white/[0.03] border-white/10 focus:border-emerald-500/50 rounded-2xl text-lg text-white placeholder:text-white/10 transition-all p-6 focus:ring-emerald-500/20"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-emerald-500/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" />
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <Sparkles className="h-5 w-5 text-emerald-400" />
                  </div>
                  <p className="text-xs text-emerald-100/50 italic">
                    "Every word you share is a thread we use to strengthen the tapestry of your experience."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 6:
        const currentRanked = aiRankedDestinations.length > 0
          ? aiRankedDestinations
          : rankDestinations(allDestinations, preferences).slice(0, 15);

        return (
          <div className="space-y-10">
            {/* Itinerary Essence Reveal */}
            <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-700">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-500 to-emerald-500/0" />
              <CardHeader className="text-center pt-12 pb-10 px-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                  <Sparkles className="h-3 w-3" />
                  Divination Complete
                </div>
                <CardTitle className="text-5xl font-black text-white tracking-tighter leading-[0.9] mb-6 drop-shadow-2xl">
                  {generatedItinerary?.title || "Your Tribal Odyssey"}
                </CardTitle>
                <CardDescription className="text-xl text-emerald-100/60 max-w-3xl mx-auto font-medium leading-relaxed italic">
                  "{generatedItinerary?.description}"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-100 shadow-sm transition-all hover:shadow-md">
                    <h4 className="font-bold mb-4 text-amber-800 flex items-center gap-2 text-lg">
                      <Compass className="h-5 w-5" />
                      Journey Blueprint
                    </h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-amber-100 pb-2">
                        <span className="text-gray-600">Travel Depth:</span>
                        <Badge variant="outline" className="bg-white text-amber-700 border-amber-200">{preferences.duration}</Badge>
                      </div>
                      <div className="flex justify-between items-center border-b border-amber-100 pb-2">
                        <span className="text-gray-600">Company:</span>
                        <Badge variant="outline" className="bg-white text-amber-700 border-amber-200">{preferences.numberOfPeople} Souls</Badge>
                      </div>
                      <div className="flex justify-between items-center border-b border-amber-100 pb-2">
                        <span className="text-gray-600">Energy Exchange:</span>
                        <div className="flex items-center gap-1 font-bold text-amber-900">
                          <DollarSign className="h-4 w-4" />
                          <span>{generatedItinerary?.estimatedBudget}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-100 shadow-sm transition-all hover:shadow-md">
                    <h4 className="font-bold mb-4 text-orange-800 flex items-center gap-2 text-lg">
                      <Sparkles className="h-5 w-5" />
                      Soul Highlights
                    </h4>
                    <div className="space-y-3">
                      {generatedItinerary?.highlights?.map((highlight, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white/50 p-2 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-orange-500 mt-1 flex-shrink-0" />
                          <span className="text-sm text-orange-900 leading-relaxed">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {geoLayers.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-orange-200">
                        <h5 className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                          <GlobeIcon className="h-3 w-3" />
                          Spatial Intel Layers
                        </h5>
                        <div className="flex flex-wrap gap-1.5">
                          {geoLayers.map((layer, idx) => (
                            <div key={idx} className="px-2 py-1 bg-white/50 backdrop-blur-[2px] rounded text-[9px] text-orange-800 border border-orange-200/50 flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-orange-400" />
                              {layer.name} ({layer.size})
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="font-bold text-amber-900 text-xl flex items-center gap-2">
                        <MapPin className="h-6 w-6" />
                        Recommended Sacred Sites
                      </h4>
                      <p className="text-amber-700 text-sm">Select the sites that call to your soul to weave into your daily path</p>
                    </div>
                    <Badge className="bg-amber-600 text-white border-none py-1 px-3">
                      {selectedDestinations.length} Sites Selected
                    </Badge>
                  </div>

                  {isLoadingData || isRanking ? (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                      <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full"></div>
                      <p className="text-amber-800 animate-pulse">
                        {isRanking ? "Our AI is weaving personalized recommendations based on your unique soul-profile..." : "Consulting the ancient maps..."}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                      {currentRanked.map((dest) => {
                        const isSelected = selectedDestinations.some(d => d.id === dest.id);
                        return (
                          <div
                            key={dest.id}
                            className={`p-6 border-2 rounded-[2rem] cursor-pointer transition-all duration-500 group relative ${isSelected
                              ? "border-emerald-500 bg-emerald-500/10 shadow-[0_0_40px_rgba(16,185,129,0.2)] scale-[1.02]"
                              : "border-white/5 bg-white/[0.03] hover:border-emerald-500/30 hover:bg-white/[0.07]"
                              }`}
                            onClick={() => handleDestinationSelect(dest)}
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-emerald-500 text-[#051109]' : 'bg-white/10 text-emerald-400'}`}>
                                    {getCategoryIcon(dest.category)}
                                  </div>
                                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500/70">{dest.category}</span>
                                </div>
                                <h5 className="text-xl font-black text-white leading-tight mb-1 group-hover:text-emerald-400 transition-colors">{dest.name}</h5>
                                <p className="text-xs text-emerald-100/40 font-bold flex items-center gap-1.5">
                                  <MapPinIcon className="h-3.5 w-3.5 text-emerald-500/50" />
                                  {dest.city}
                                </p>
                              </div>
                              <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all duration-500 ${isSelected
                                ? "bg-emerald-500 border-emerald-500 rotate-12 scale-110"
                                : "border-white/10 group-hover:border-emerald-500/30"
                                }`}>
                                {isSelected ? <CheckCircleIcon className="h-5 w-5 text-[#051109]" /> : <PlusIcon className="h-4 w-4 text-white/20 group-hover:text-emerald-500/50" />}
                              </div>
                            </div>

                            {dest.matchReason ? (
                              <div className="bg-emerald-500/5 p-4 rounded-3xl border border-emerald-500/10 mb-4 group-hover:bg-emerald-500/10 transition-colors">
                                <p className="text-[11px] text-emerald-100/60 italic leading-relaxed font-medium">
                                  "Divination: {dest.matchReason}"
                                </p>
                              </div>
                            ) : dest.description && (
                              <p className="text-xs text-emerald-100/30 line-clamp-2 italic mb-4 font-medium leading-relaxed group-hover:text-emerald-100/50">
                                {dest.description}
                              </p>
                            )}

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <Badge className="bg-white/5 hover:bg-white/10 text-emerald-100/60 font-bold border-white/5 text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">
                                {dest.fee}
                              </Badge>

                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setVrPreviewSite(dest.name);
                                  setIsVrOpen(true);
                                }}
                                className="h-8 px-3 rounded-xl bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500 hover:text-[#051109] transition-all border border-emerald-500/10 flex items-center gap-1.5 group/vr"
                              >
                                <Maximize2 className="h-3 w-3 group-hover/vr:scale-110 transition-transform" />
                                <span className="text-[9px] font-black uppercase tracking-widest">VR Preview</span>
                              </Button>

                              {dest.score && (
                                <div className="text-[10px] font-black text-emerald-500 flex items-center gap-1.5 uppercase tracking-widest">
                                  <TrendingUpIcon className="h-3.5 w-3.5 animate-pulse" />
                                  {Math.round(dest.score)}% Match
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Cultural Experts Integration */}
                {selectedDestinations.length > 0 && (
                  <div className="mt-16 bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                    <div className="flex items-center gap-6 mb-12">
                      <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 shadow-inner">
                        <Users className="h-8 w-8 text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="font-black text-white text-3xl tracking-tight uppercase">Connect with Wisdom Keepers</h4>
                        <p className="text-emerald-100/40 font-bold uppercase tracking-widest text-[10px] mt-1">Artisans and guides nearby your chosen path</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Nearby Artisans */}
                      <div className="space-y-6">
                        <h5 className="font-black text-emerald-100 uppercase tracking-widest text-xs flex items-center gap-3">
                          <Palette className="h-5 w-5 text-emerald-400" />
                          Tribal Artisans Nearby
                        </h5>
                        <div className="space-y-4">
                          {getNearbyExperts(selectedDestinations).artisans.length > 0 ? (
                            getNearbyExperts(selectedDestinations).artisans.slice(0, 3).map(artisan => (
                              <div key={artisan.id} className="bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all group/artisan">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <div className="font-black text-white group-hover/artisan:text-emerald-400 transition-colors uppercase tracking-tight">{artisan.name}</div>
                                      <VerifiedBadge entityId={artisan.id} name={artisan.name || ""} />
                                    </div>
                                    <div className="text-[10px] text-emerald-100/40 font-bold uppercase tracking-widest mt-1">{artisan.craft} • {artisan.village}</div>
                                  </div>
                                  <Button size="sm" variant="ghost" className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-[#051109] rounded-xl font-bold uppercase text-[9px] tracking-widest px-4">
                                    <MessageSquare className="h-4 w-4 mr-2" />
                                    Commune
                                  </Button>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-xs text-emerald-100/30 italic font-medium bg-white/5 p-4 rounded-2xl border border-white/5">Finding local hands to guide your craft journey...</div>
                          )}
                        </div>
                      </div>

                      {/* Nearby Guides */}
                      <div className="space-y-6">
                        <h5 className="font-black text-emerald-100 uppercase tracking-widest text-xs flex items-center gap-3">
                          <Compass className="h-5 w-5 text-emerald-400" />
                          Sacred Path Guides
                        </h5>
                        <div className="space-y-4">
                          {getNearbyExperts(selectedDestinations).guides.length > 0 ? (
                            getNearbyExperts(selectedDestinations).guides.slice(0, 3).map(guide => (
                              <div key={guide.id} className="bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all group/guide">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <div className="font-black text-white group-hover/guide:text-emerald-400 transition-colors uppercase tracking-tight">{guide.name}</div>
                                      <VerifiedBadge entityId={guide.id} name={guide.name || ""} />
                                    </div>
                                    <div className="text-[10px] text-emerald-100/40 font-bold uppercase tracking-widest mt-1">{guide.specialty} • {guide.location}</div>
                                  </div>
                                  <Button size="sm" variant="ghost" className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-[#051109] rounded-xl font-bold uppercase text-[9px] tracking-widest px-4">
                                    <UserCheck className="h-3.3 w-3.5 mr-2" />
                                    Enlist
                                  </Button>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-xs text-emerald-100/30 italic font-medium bg-white/5 p-4 rounded-2xl border border-white/5">Waiting for an elder to join your path...</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            {/* Transportation Selection */}
            <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-700">
              <CardHeader className="text-center pt-10 pb-6">
                <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                  <Wind className="h-8 w-8 text-emerald-400" />
                </div>
                <CardTitle className="text-4xl font-black text-white tracking-tight leading-tight">
                  CHOOSE YOUR<br />JOURNEY'S BREATH
                </CardTitle>
                <CardDescription className="text-emerald-100/60 mt-4 text-base max-w-md mx-auto">
                  Select how you wish to flow between the nodes of the sacred heartland
                </CardDescription>
              </CardHeader>
              <CardContent className="px-10 pb-12">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                  {transportation.map((transport) => {
                    const isSelected = selectedTransport === transport.type;
                    return (
                      <div
                        key={transport.type}
                        className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-500 group border-2 ${isSelected
                          ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                          : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-emerald-500/30"
                          }`}
                        onClick={() => setSelectedTransport(transport.type)}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 animate-in zoom-in duration-300">
                            <CheckIcon className="h-5 w-5 text-emerald-400" />
                          </div>
                        )}
                        <div className="flex flex-col items-center text-center">
                          <div className={`p-4 rounded-2xl mb-4 transition-all duration-500 ${isSelected ? 'bg-emerald-500 text-[#051109]' : 'bg-white/5 text-emerald-500/70 group-hover:text-emerald-400'}`}>
                            {transport.type === "Car" && <Car className="h-6 w-6" />}
                            {transport.type === "Taxi" && <Car className="h-6 w-6" />}
                            {transport.type === "Bus" && <Bus className="h-6 w-6" />}
                            {transport.type === "Auto" && <div className="text-2xl">🛺</div>}
                            {transport.type === "Train" && <TrainIcon className="h-6 w-6" />}
                          </div>
                          <div className={`font-black tracking-tight text-sm mb-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>{transport.mode}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/60">₹{transport.costPerKm}/km</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Action Buttons (Premium Toolbar) */}
            <div className="flex flex-wrap justify-center gap-6 py-10 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5 pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

              <Button
                variant="outline"
                onClick={() => setCurrentStep(6)}
                className="bg-white/5 border-white/10 text-emerald-100 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-400 group px-8 h-14 rounded-2xl transition-all duration-500 shadow-xl"
              >
                <RefreshCw className="h-4 w-4 mr-3 group-hover:rotate-180 transition-transform duration-1000" />
                <span className="font-black uppercase tracking-widest text-[10px]">Reshape Journey</span>
              </Button>

              <Button
                variant="outline"
                onClick={downloadItineraryPDF}
                className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-[#051109] px-8 h-14 rounded-2xl transition-all duration-500 shadow-[0_0_30px_rgba(16,185,129,0.1)]"
              >
                <Download className="h-4 w-4 mr-3" />
                <span className="font-black uppercase tracking-widest text-[10px]">Download Path</span>
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  const bookingLinks = dayByDayPlan?.plans?.map(plan =>
                    `https://www.makemytrip.com/hotels/${plan.city.replace(/\s+/g, '-').toLowerCase()}-hotels.html`
                  ) || [];
                  bookingLinks.forEach((link, index) => {
                    setTimeout(() => window.open(link, '_blank'), index * 500);
                  });
                }}
                className="bg-white/5 border-white/10 text-emerald-100 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-400 px-8 h-14 rounded-2xl transition-all duration-500 shadow-xl"
              >
                <ExternalLink className="h-4 w-4 mr-3" />
                <span className="font-black uppercase tracking-widest text-[10px]">Secure Shelters</span>
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  const transportLinks = ['https://www.irctc.co.in', 'https://www.redbus.in', 'https://www.olacabs.com'];
                  transportLinks.forEach((link, index) => {
                    setTimeout(() => window.open(link, '_blank'), index * 500);
                  });
                }}
                className="bg-white/5 border-white/10 text-emerald-100 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-400 px-8 h-14 rounded-2xl transition-all duration-500 shadow-xl"
              >
                <Car className="h-4 w-4 mr-3" />
                <span className="font-black uppercase tracking-widest text-[10px]">Secure Passage</span>
              </Button>
            </div>

            {/* Real-time Journey Tracker (Premium Status Dashboard) */}
            {/* Real-time Journey Tracker (Premium Status Dashboard) */}
            <Card className="bg-emerald-950/40 backdrop-blur-2xl border-white/10 shadow-[0_0_100px_rgba(16,185,129,0.1)] overflow-hidden relative rounded-[3rem]">
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12 scale-150 pointer-events-none">
                <Compass className="h-64 w-64 text-emerald-400" />
              </div>
              <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

              <CardHeader className="text-center relative z-10 pt-12 pb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Neural Path active
                </div>
                <CardTitle className="text-4xl font-black text-white tracking-tighter flex items-center justify-center gap-4">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <Zap className="h-8 w-8 text-emerald-400 animate-pulse" />
                  </div>
                  JOURNEY PULSE TRACKER
                </CardTitle>
                <CardDescription className="text-emerald-100/40 max-w-sm mx-auto font-medium mt-4 tracking-wide">
                  Autonomous monitoring of your spiritual passage through the heartland
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10 pb-12 px-12">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white/[0.03] backdrop-blur-3xl p-8 rounded-[2rem] border border-white/5 hover:bg-white/[0.05] transition-all group overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
                      <CheckCircleIcon className="h-24 w-24" />
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-emerald-500/20 rounded-2xl">
                        <CheckCircleIcon className="h-6 w-6 text-emerald-400" />
                      </div>
                      <span className="font-black text-white uppercase tracking-widest text-xs">Nodes Unified</span>
                    </div>
                    <div className="text-5xl font-black text-white mb-2 leading-none tracking-tighter">0</div>
                    <div className="text-[10px] text-emerald-100/30 font-bold uppercase tracking-widest">Completed Rites</div>
                  </div>

                  <div className="bg-white/[0.03] backdrop-blur-3xl p-8 rounded-[2rem] border border-white/5 hover:bg-white/[0.05] transition-all group overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
                      <Clock className="h-24 w-24" />
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-blue-500/20 rounded-2xl">
                        <Clock className="h-6 w-6 text-blue-400" />
                      </div>
                      <span className="font-black text-white uppercase tracking-widest text-xs">Temporal Phase</span>
                    </div>
                    <div className="text-5xl font-black text-blue-400/90 mb-2 leading-none tracking-tighter">DAY 1</div>
                    <div className="text-[10px] text-blue-100/30 font-bold uppercase tracking-widest">Initial Harmonization</div>
                  </div>

                  <div className="bg-white/[0.03] backdrop-blur-3xl p-8 rounded-[2rem] border border-white/5 hover:bg-white/[0.05] transition-all group overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
                      <TargetIcon className="h-24 w-24" />
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-amber-500/20 rounded-2xl">
                        <TargetIcon className="h-6 w-6 text-amber-400" />
                      </div>
                      <span className="font-black text-white uppercase tracking-widest text-xs">Potentials Left</span>
                    </div>
                    <div className="text-5xl font-black text-amber-400/90 mb-2 leading-none tracking-tighter">{dayByDayPlan?.plans?.length || 0}</div>
                    <div className="text-[10px] text-amber-100/30 font-bold uppercase tracking-widest">Days of Exploration</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Day-by-Day Plan Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 px-10 bg-white/[0.02] rounded-[3rem] border border-white/5 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500/30 group-hover:h-3/4 transition-all duration-700" />
              <div>
                <h3 className="text-3xl font-black text-white tracking-tighter flex items-center gap-4 uppercase">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <Compass className="h-7 w-7 text-emerald-400" />
                  </div>
                  Sequence of Enlightenment
                </h3>
                <p className="text-emerald-100/40 font-medium mt-3 max-w-xl text-sm leading-relaxed">A surgical, node-by-node reconstruction of your sacred journey through Jharkhand's heartlands.</p>
              </div>

              <div className="flex items-center gap-4 relative z-10">
                <Button
                  onClick={handleShareJourney}
                  disabled={isSaving}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-[#051109] h-14 px-10 rounded-2xl transition-all duration-500 shadow-xl group/share"
                >
                  {isSaving ? (
                    <RefreshCw className="h-5 w-5 mr-3 animate-spin" />
                  ) : copied ? (
                    <Check className="h-5 w-5 mr-3" />
                  ) : (
                    <Share className="h-5 w-5 mr-3 group-hover/share:scale-110 transition-transform" />
                  )}
                  <span className="font-black uppercase tracking-widest text-[11px]">{copied ? "Encoded!" : "Share Path"}</span>
                </Button>

                {shareId && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      const url = `${window.location.origin}${window.location.pathname}?shareId=${shareId}`;
                      navigator.clipboard.writeText(url);
                      toast.success("Link copied!");
                    }}
                    className="bg-white/5 border border-white/10 text-white hover:bg-white/10 h-14 px-10 rounded-2xl transition-all duration-500 shadow-xl"
                  >
                    <Copy className="h-4 w-4 mr-3" />
                    <span className="font-black uppercase tracking-widest text-[11px]">Copy link</span>
                  </Button>
                )}
              </div>
            </div>

            {/* Day-by-Day Plan */}
            <div className="space-y-12">
              {dayByDayPlan?.plans.map((plan, index) => (
                <Card key={plan.day} className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[3rem] shadow-2xl overflow-hidden relative group">
                  <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500/20 group-hover:bg-emerald-500 transition-colors duration-500" />
                  <CardHeader className="px-10 pt-10 pb-6 border-b border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col items-center justify-center w-20 h-20 bg-emerald-500/10 rounded-[2rem] border border-emerald-500/20 shadow-inner">
                          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/50 -mb-1">Day</span>
                          <span className="text-4xl font-black text-white">{plan.day}</span>
                        </div>
                        <div>
                          <CardTitle className="text-3xl font-black text-white tracking-tight leading-none mb-2">{plan.city}</CardTitle>
                          <CardDescription className="text-emerald-100/40 font-bold uppercase tracking-[0.2em] text-[10px]">{plan.date}</CardDescription>
                        </div>
                      </div>
                      <Badge className="bg-white/5 text-emerald-400 border border-white/10 px-6 py-2 rounded-2xl font-black text-lg">
                        ₹{plan.estimatedDayCost} {plan.costPerPerson > 0 ? `(₹${plan.costPerPerson}/soul)` : ''}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-10">
                    <div className="grid md:grid-cols-2 gap-12">
                      {/* Hotel Information */}
                      <div className="bg-white/[0.03] p-8 rounded-[2.5rem] border border-white/5 relative group/hotel">
                        <h4 className="font-black mb-8 flex items-center gap-3 text-sm uppercase tracking-widest text-emerald-400">
                          <Building className="h-5 w-5" />
                          Sacred Resting Place
                        </h4>
                        <div className="space-y-6">
                          <div>
                            <div className="text-2xl font-black text-white mb-2 group-hover/hotel:text-emerald-400 transition-colors">{plan.hotel.name}</div>
                            <div className="flex items-center gap-1.5 mb-4">
                              {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} className={`h-3 w-3 ${i < Math.floor(plan.hotel.rating) ? 'fill-emerald-400 text-emerald-400' : 'text-white/10'}`} />
                              ))}
                              <span className="text-[10px] font-black text-emerald-100/40 ml-2 uppercase tracking-tighter">{plan.hotel.rating} DIVINE RANK</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30 block mb-1">Convergence</span>
                              <div className="font-black text-white">{plan.hotel.checkIn}</div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30 block mb-1">Departure</span>
                              <div className="font-black text-white">{plan.hotel.checkOut}</div>
                            </div>
                          </div>

                          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400/50 block mb-1">Energy Exchange</span>
                            <span className="text-xl font-black text-emerald-400">₹{plan.hotel.price} <span className="text-xs text-emerald-400/50">/ Night</span></span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {plan.hotel.amenities.slice(0, 4).map((amenity, idx) => (
                              <Badge key={idx} className="bg-white/5 text-emerald-100/60 border-white/10 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl">
                                {amenity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Destinations for the day */}
                      <div className="space-y-8">
                        <h4 className="font-black flex items-center gap-3 text-sm uppercase tracking-widest text-emerald-400">
                          <MapPin className="h-5 w-5" />
                          Nodes of Exploration
                        </h4>
                        <div className="space-y-6">
                          {plan.destinations.map((dest, idx) => {
                            const crowdInfo = getCrowdPrediction(dest.name);
                            return (
                              <div key={idx} className="bg-white/[0.03] p-6 rounded-[2rem] border border-white/5 relative group/dest">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <h5 className="text-xl font-black text-white mb-2 group-hover/dest:text-emerald-400 transition-colors">{dest.name}</h5>
                                    <div className="flex items-center gap-4">
                                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest">
                                        <Clock className="h-3.5 w-3.5" />
                                        {dest.visitTime}
                                      </div>
                                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest">
                                        {getCategoryIcon(dest.category)}
                                        {dest.category}
                                      </div>
                                    </div>
                                  </div>
                                  <Badge className="bg-emerald-500/20 text-emerald-400 border-none font-black text-[10px] px-3 py-1 rounded-lg tracking-widest">
                                    {dest.fee}
                                  </Badge>
                                </div>

                                {/* Crowd Prediction */}
                                <div className="mt-6 pt-6 border-t border-white/5">
                                  <div className="flex items-center justify-between mb-4">
                                    <div className="text-[10px] font-black text-emerald-100/30 uppercase tracking-[0.2em] flex items-center gap-2">
                                      <Users className="h-3.5 w-3.5" />
                                      Resonance Density:
                                    </div>
                                    <Badge
                                      className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg ${crowdInfo.crowdLevel === "Very High" ? "bg-red-500/20 text-red-400" :
                                        crowdInfo.crowdLevel === "High" ? "bg-amber-500/20 text-amber-400" :
                                          "bg-emerald-500/20 text-emerald-400"
                                        }`}
                                    >
                                      {crowdInfo.crowdLevel}
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-3 rounded-xl">
                                      <span className="text-[8px] font-black text-emerald-100/30 uppercase block mb-1">Optimal Window</span>
                                      <span className="text-[10px] font-black text-emerald-400">{crowdInfo.bestTime}</span>
                                    </div>
                                    <div className="bg-white/5 p-3 rounded-xl text-right">
                                      <span className="text-[8px] font-black text-emerald-100/30 uppercase block mb-1">Peak Disturbance</span>
                                      <span className="text-[10px] font-black text-red-400/70">{crowdInfo.peak}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Transportation Details */}
                    <div className="mt-12 bg-emerald-500/5 p-8 rounded-[2.5rem] border border-emerald-500/10 relative overflow-hidden group/trans">
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover/trans:rotate-12 transition-transform">
                        <Wind className="h-24 w-24 text-emerald-400" />
                      </div>
                      <h4 className="font-black mb-6 flex items-center gap-3 text-sm uppercase tracking-widest text-emerald-400">
                        <Wind className="h-5 w-5" />
                        Neural Pathways
                      </h4>
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <div className="space-y-3">
                            {plan.transportation.map((transport, idx) => (
                              <div key={idx} className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                                <div className="font-black text-white text-sm tracking-tight">{transport.from} <span className="text-emerald-500 mx-2">→</span> {transport.to}</div>
                                <div className="flex items-center gap-4 mt-2">
                                  <div className="text-[10px] font-black text-emerald-100/40 uppercase tracking-widest flex items-center gap-1.5">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                    {transport.mode}
                                  </div>
                                  <div className="text-[10px] font-black text-emerald-100/40 uppercase tracking-widest flex items-center gap-1.5">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                    {transport.duration}
                                  </div>
                                  <Badge className="bg-emerald-500/20 text-emerald-400 border-none font-black text-[9px]">
                                    ₹{transport.cost}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col justify-center">
                          <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-4">Journey Insight</div>
                          <div className="space-y-3">
                            {[
                              "Travel like the wind - swift and purposeful",
                              "Each journey carries stories of ancient paths",
                              "Respect the land that welcomes your footsteps",
                              "Let the journey transform your spirit"
                            ].map((text, i) => (
                              <div key={i} className="flex items-center gap-3 text-[11px] font-medium text-emerald-100/40 italic">
                                <div className="w-1 h-1 rounded-full bg-emerald-500/30" />
                                {text}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Trip Map */}
            <Card className="bg-white/5 backdrop-blur-2xl border-white/10 rounded-[3rem] shadow-2xl overflow-hidden mt-12">
              <CardHeader className="text-center pt-12 pb-6">
                <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                  <Compass className="h-8 w-8 text-emerald-400" />
                </div>
                <CardTitle className="text-4xl font-black text-white tracking-tight uppercase">
                  Sacred Geometries
                </CardTitle>
                <CardDescription className="text-emerald-100/40 mt-4 text-base max-w-md mx-auto">
                  Visualize the complete topological map of your tribal journey across Jharkhand
                </CardDescription>
              </CardHeader>
              <CardContent className="p-1 pb-1">
                <div className="rounded-[2.5rem] overflow-hidden border border-white/5 m-4">
                  <TripMap dayByDayPlan={dayByDayPlan.plans} selectedTransport={selectedTransport} />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#051109] relative overflow-hidden text-slate-100">
      {/* Premium Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-900/20 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Header */}
      <div className="relative border-b border-white/5 bg-emerald-950/30 backdrop-blur-md shadow-2xl z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-emerald-100/70 hover:text-emerald-400 transition-all group">
              <ArrowLeftIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium tracking-wide">Back to Homeland</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
                <FeatherIcon className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block text-left">
                <h1 className="text-white font-black text-xl tracking-tighter leading-none">AI JOURNEY</h1>
                <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-[0.3em]">Weaver Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Tracking */}
      {currentStep <= 5 && (
        <div className="relative bg-white/5 backdrop-blur-md border-b border-white/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-500/20 rounded-lg">
                  <CompassIcon className="h-5 w-5 text-emerald-400" />
                </div>
                <span className="font-bold text-white tracking-tight">Phase Transformation</span>
              </div>
              <div className="text-[10px] font-black tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Step {currentStep} of 5
              </div>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-green-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-700 ease-out"
                style={{ width: `${(currentStep / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Core Weaver Interface */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[60vh] flex flex-col justify-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          {renderStep()}
        </div>

        {/* Global Navigation - Only for first 5 steps */}
        {currentStep <= 5 && (
          <div className="flex justify-between items-center mt-12 mb-8 gap-4 max-w-2xl mx-auto w-full">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-8 h-12 rounded-2xl border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 transition-all backdrop-blur-sm disabled:opacity-20"
            >
              <WindIcon className="h-4 w-4 mr-2" />
              Retrace Path
            </Button>

            {currentStep === 5 ? (
              <Button
                onClick={generateItinerary}
                disabled={isGenerating || !preferences.travelerType || !preferences.budget || !preferences.duration}
                className="px-10 h-12 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold shadow-[0_10px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_15px_30px_rgba(16,185,129,0.5)] transform hover:-translate-y-1 transition-all active:scale-95"
              >
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCwIcon className="h-4 w-4 animate-spin" />
                    Weaving...
                  </div>
                ) : (
                  <>
                    <SparklesIcon className="h-4 w-4 mr-2" />
                    Weave Journey
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !preferences.travelerType) ||
                  (currentStep === 2 && preferences.interests.length === 0) ||
                  (currentStep === 3 && !preferences.budget) ||
                  (currentStep === 4 && !preferences.duration)
                }
                className="px-10 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-900/20 transform hover:-translate-y-1 transition-all active:scale-95"
              >
                Next Threshold
                <CompassIcon className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        )}

        {/* Specialized Navigation for Step 6 */}
        {currentStep === 6 && (
          <div className="flex justify-between items-center mt-12 mb-8 gap-4 max-w-2xl mx-auto w-full">
            <Button
              variant="outline"
              onClick={handlePrevious}
              className="px-8 h-12 rounded-2xl border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              <WindIcon className="h-4 w-4 mr-2" />
              Retrace Path
            </Button>
            <Button
              onClick={generateDayByDayPlan}
              disabled={isGenerating || selectedDestinations.length === 0}
              className="px-12 h-14 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 text-white text-lg font-black tracking-tighter shadow-[0_15px_30px_rgba(16,185,129,0.4)] hover:shadow-[0_20px_40px_rgba(16,185,129,0.6)] transform hover:-translate-y-1 transition-all active:scale-95"
            >
              {isGenerating ? (
                <div className="flex items-center gap-3">
                  <RefreshCwIcon className="h-6 w-6 animate-spin" />
                  CREATING...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <SparklesIcon className="h-6 w-6" />
                  FINALIZE WEAVE
                </div>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* Chatbot */}
      <TourismChatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />

      {/* VR Preview Modal */}
      {vrPreviewSite && (
        <VRPreview
          isOpen={isVrOpen}
          onClose={() => setIsVrOpen(false)}
          siteName={vrPreviewSite}
        />
      )}
    </div>
  );
}

export default function AIPlanner() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-amber-50">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-10 w-10 text-amber-600 animate-spin" />
          <p className="text-amber-900 font-medium">Preparing your journey...</p>
        </div>
      </div>
    }>
      <AIPlannerContent />
    </Suspense>
  );
}