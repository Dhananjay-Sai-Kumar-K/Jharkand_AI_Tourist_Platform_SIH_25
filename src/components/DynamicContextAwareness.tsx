"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Cloud, 
  MapPin, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Navigation,
  Thermometer,
  CloudRain,
  Wind,
  Car,
  Train,
  Plane,
  Zap,
  TrendingUp,
  Bell,
  Map,
  Satellite
} from "lucide-react";

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  visibility: number;
  forecast: {
    time: string;
    temp: number;
    condition: string;
    precipitation: number;
  }[];
}

interface TransportData {
  mode: string;
  status: "on_time" | "delayed" | "cancelled";
  delay: number;
  nextArrival: string;
  reliability: number;
}

interface LocationData {
  lat: number;
  lng: number;
  accuracy: number;
  nearestLandmark: string;
  distanceToLandmark: number;
  nearbyAttractions: {
    name: string;
    distance: number;
    travelTime: number;
    type: string;
  }[];
}

interface AlertData {
  id: string;
  type: "weather" | "transport" | "crowd" | "safety";
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  impact: string;
  recommendation: string;
  timestamp: string;
}

interface ContextEvent {
  id: string;
  type: "weather_change" | "transport_delay" | "crowd_update" | "location_change";
  timestamp: string;
  data: any;
  impact: string;
  action: string;
}

export default function DynamicContextAwareness() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [transportData, setTransportData] = useState<TransportData[]>([]);
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [contextEvents, setContextEvents] = useState<ContextEvent[]>([]);
  const [isRealTime, setIsRealTime] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Initialize mock data
  useEffect(() => {
    const mockWeatherData: WeatherData = {
      temperature: 28,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 12,
      precipitation: 20,
      visibility: 10,
      forecast: [
        { time: "12:00", temp: 30, condition: "Sunny", precipitation: 0 },
        { time: "15:00", temp: 32, condition: "Partly Cloudy", precipitation: 10 },
        { time: "18:00", temp: 27, condition: "Cloudy", precipitation: 30 },
        { time: "21:00", temp: 24, condition: "Light Rain", precipitation: 60 }
      ]
    };

    const mockTransportData: TransportData[] = [
      {
        mode: "Bus",
        status: "delayed",
        delay: 25,
        nextArrival: "14:30",
        reliability: 75
      },
      {
        mode: "Train",
        status: "on_time",
        delay: 0,
        nextArrival: "15:15",
        reliability: 90
      },
      {
        mode: "Taxi",
        status: "on_time",
        delay: 0,
        nextArrival: "Available",
        reliability: 95
      }
    ];

    const mockLocationData: LocationData = {
      lat: 23.3441,
      lng: 85.3096,
      accuracy: 5,
      nearestLandmark: "Ranchi Lake",
      distanceToLandmark: 0.8,
      nearbyAttractions: [
        { name: "Ranchi Lake", distance: 0.8, travelTime: 10, type: "Scenic" },
        { name: "Tribal Research Institute", distance: 2.1, travelTime: 15, type: "Cultural" },
        { name: "Pahari Mandir", distance: 3.5, travelTime: 20, type: "Religious" },
        { name: "Hundru Falls", distance: 45, travelTime: 60, type: "Nature" }
      ]
    };

    const mockAlerts: AlertData[] = [
      {
        id: "1",
        type: "weather",
        severity: "medium",
        title: "Rain Expected This Evening",
        description: "Heavy rainfall expected around 6 PM with possible thunderstorms.",
        impact: "Outdoor activities may be affected",
        recommendation: "Plan indoor activities or carry rain gear",
        timestamp: "2024-01-15T10:30:00Z"
      },
      {
        id: "2",
        type: "transport",
        severity: "high",
        title: "Bus Service Disruption",
        description: "Major bus delays due to traffic congestion on NH-33.",
        impact: "Travel time increased by 45+ minutes",
        recommendation: "Consider alternative transport or reschedule",
        timestamp: "2024-01-15T11:15:00Z"
      },
      {
        id: "3",
        type: "crowd",
        severity: "low",
        title: "High Crowd at Betla National Park",
        description: "Weekend crowd expected to be above normal levels.",
        impact: "Longer wait times for safari bookings",
        recommendation: "Book in advance or visit during weekdays",
        timestamp: "2024-01-15T09:00:00Z"
      }
    ];

    const mockContextEvents: ContextEvent[] = [
      {
        id: "1",
        type: "weather_change",
        timestamp: "2024-01-15T10:00:00Z",
        data: { from: "Sunny", to: "Partly Cloudy", temperature: 28 },
        impact: "Moderate impact on outdoor photography plans",
        action: "Adjusted itinerary timing for optimal lighting"
      },
      {
        id: "2",
        type: "transport_delay",
        timestamp: "2024-01-15T11:00:00Z",
        data: { mode: "Bus", delay: 25, route: "Ranchi-Betla" },
        impact: "Delayed arrival at Betla National Park",
        action: "Reallocated activities, added buffer time"
      },
      {
        id: "3",
        type: "location_change",
        timestamp: "2024-01-15T12:00:00Z",
        data: { from: "Ranchi", to: "En route Betla", distance: 45 },
        impact: "Updated nearby attraction recommendations",
        action: "Added stop at Hundru Falls based on new location"
      }
    ];

    setWeatherData(mockWeatherData);
    setTransportData(mockTransportData);
    setLocationData(mockLocationData);
    setAlerts(mockAlerts);
    setContextEvents(mockContextEvents);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    if (!isRealTime) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Simulate random updates
      if (Math.random() > 0.7) {
        // Update weather
        setWeatherData(prev => prev ? {
          ...prev,
          temperature: prev.temperature + (Math.random() - 0.5) * 2,
          precipitation: Math.max(0, Math.min(100, prev.precipitation + (Math.random() - 0.5) * 10))
        } : null);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isRealTime]);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return <Thermometer className="h-6 w-6 text-yellow-500" />;
      case "cloudy":
      case "partly cloudy":
        return <Cloud className="h-6 w-6 text-gray-500" />;
      case "rain":
      case "light rain":
        return <CloudRain className="h-6 w-6 text-blue-500" />;
      default:
        return <Cloud className="h-6 w-6 text-gray-400" />;
    }
  };

  const getTransportIcon = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "bus":
        return <Car className="h-5 w-5" />;
      case "train":
        return <Train className="h-5 w-5" />;
      case "taxi":
        return <Car className="h-5 w-5" />;
      case "flight":
        return <Plane className="h-5 w-5" />;
      default:
        return <Car className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on_time":
        return "text-green-600";
      case "delayed":
        return "text-yellow-600";
      case "cancelled":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dynamic Context Awareness</h1>
            <p className="text-gray-600">Real-time monitoring and adaptive itinerary management</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className={`w-2 h-2 rounded-full ${isRealTime ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              {isRealTime ? 'Live' : 'Paused'}
            </div>
            <Button
              variant={isRealTime ? "default" : "outline"}
              size="sm"
              onClick={() => setIsRealTime(!isRealTime)}
            >
              {isRealTime ? 'Pause' : 'Resume'} Updates
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-500">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
          <TabsTrigger value="location">Location</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Cloud className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Weather</p>
                    <p className="font-semibold">
                      {weatherData ? `${weatherData.temperature}°C` : 'Loading...'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Navigation className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-semibold">
                      {locationData ? locationData.nearestLandmark : 'Loading...'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Car className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Transport</p>
                    <p className="font-semibold">
                      {transportData.length > 0 ? `${transportData.filter(t => t.status === 'on_time').length}/${transportData.length} On Time` : 'Loading...'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Active Alerts</p>
                    <p className="font-semibold">{alerts.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  Recent Context Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {contextEvents.slice(0, 5).map((event) => (
                    <div key={event.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="p-1 bg-blue-100 rounded">
                        <Zap className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm capitalize">
                            {event.type.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatTime(event.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{event.impact}</p>
                        <p className="text-xs text-green-600 mt-1">Action: {event.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-orange-600" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <Alert key={alert.id} className={`border-l-4 ${alert.severity === 'high' ? 'border-l-red-500' : alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'}`}>
                      <AlertTriangle className={`h-4 w-4 ${alert.severity === 'high' ? 'text-red-500' : alert.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'}`} />
                      <AlertDescription>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{alert.title}</span>
                              <Badge className={getSeverityColor(alert.severity)}>
                                {alert.severity}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-1">{alert.description}</p>
                            <p className="text-xs text-blue-600">{alert.recommendation}</p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {formatTime(alert.timestamp)}
                          </span>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="weather" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="h-5 w-5 text-blue-600" />
                    Current Weather
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {weatherData && (
                    <div className="text-center">
                      <div className="flex justify-center mb-4">
                        {getWeatherIcon(weatherData.condition)}
                      </div>
                      <div className="text-3xl font-bold mb-2">{weatherData.temperature}°C</div>
                      <div className="text-gray-600 mb-4">{weatherData.condition}</div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Humidity</p>
                          <p className="font-medium">{weatherData.humidity}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Wind Speed</p>
                          <p className="font-medium">{weatherData.windSpeed} km/h</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Precipitation</p>
                          <p className="font-medium">{weatherData.precipitation}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Visibility</p>
                          <p className="font-medium">{weatherData.visibility} km</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Satellite className="h-5 w-5 text-purple-600" />
                    Weather Forecast
                  </CardTitle>
                  <CardDescription>
                    Next 24 hours weather prediction
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {weatherData?.forecast.map((period, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          {getWeatherIcon(period.condition)}
                          <div>
                            <div className="font-medium">{period.time}</div>
                            <div className="text-sm text-gray-600">{period.condition}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{period.temp}°C</div>
                          <div className="text-sm text-gray-600">{period.precipitation}% rain</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="transport" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {transportData.map((transport, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getTransportIcon(transport.mode)}
                    {transport.mode}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Status</span>
                      <span className={`font-medium ${getStatusColor(transport.status)}`}>
                        {transport.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    
                    {transport.delay > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Delay</span>
                        <span className="font-medium text-yellow-600">
                          +{transport.delay} min
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Next Arrival</span>
                      <span className="font-medium">{transport.nextArrival}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Reliability</span>
                      <div className="flex items-center gap-2">
                        <Progress value={transport.reliability} className="w-16 h-2" />
                        <span className="text-sm font-medium">{transport.reliability}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="location" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5 text-green-600" />
                  Current Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                {locationData && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600 mb-2">Coordinates</div>
                      <div className="font-mono text-sm">
                        {locationData.lat.toFixed(4)}, {locationData.lng.toFixed(4)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Accuracy: ±{locationData.accuracy}m
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600 mb-2">Nearest Landmark</div>
                      <div className="font-medium">{locationData.nearestLandmark}</div>
                      <div className="text-sm text-gray-600">
                        {locationData.distanceToLandmark} km away
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-purple-600" />
                  Nearby Attractions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {locationData?.nearbyAttractions.map((attraction, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">{attraction.name}</div>
                        <div className="text-sm text-gray-600">{attraction.type}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{attraction.distance} km</div>
                        <div className="text-xs text-gray-600">{attraction.travelTime} min</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="mt-6">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className={`border-l-4 ${alert.severity === 'high' ? 'border-l-red-500' : alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className={`h-5 w-5 ${alert.severity === 'high' ? 'text-red-500' : alert.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'}`} />
                        {alert.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{alert.type}</Badge>
                        <span className="text-xs text-gray-500">
                          {formatTime(alert.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-1">Description</h4>
                      <p className="text-sm text-gray-600">{alert.description}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-sm mb-1">Impact</h4>
                      <p className="text-sm text-gray-600">{alert.impact}</p>
                    </div>
                    
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h4 className="font-medium text-sm mb-1 text-blue-800">Recommendation</h4>
                      <p className="text-sm text-blue-700">{alert.recommendation}</p>
                    </div>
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