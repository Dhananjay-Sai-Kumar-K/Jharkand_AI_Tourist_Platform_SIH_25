"use client";

import { useState, useEffect, useCallback } from "react";
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer, Polyline, InfoWindow, HeatmapLayer } from "@react-google-maps/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Navigation, Route, Calendar, Clock, DollarSign, Activity, PersonStanding } from "lucide-react";

const mapContainerStyle = {
  width: "100%",
  height: "500px",
  borderRadius: "0.5rem",
};

const center = {
  lat: 23.4108,
  lng: 85.0000, // Center of Jharkhand
};

const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = ["places", "visualization"];

interface Destination {
  name: string;
  category: string;
  fee: string;
  coordinates: [number, number];
  city: string;
}

interface DayPlan {
  day: number;
  date: string;
  city: string;
  hotel: {
    name: string;
    price: number;
    rating: number;
  };
  destinations: Destination[];
  transportDetails: Array<{
    from: string;
    to: string;
    mode: string;
    distance: number;
    cost: number;
    time: string;
  }>;
  totalDistance: number;
  totalCost: number;
  estimatedDayCost?: number;
}

interface TripMapProps {
  dayByDayPlan: DayPlan[];
  selectedTransport: string;
}

export default function TripMap({ dayByDayPlan, selectedTransport }: TripMapProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "demo-key",
    libraries,
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<Destination | null>(null);
  const [mapType, setMapType] = useState<"daily" | "complete">("daily");

  const [showHeatmap, setShowHeatmap] = useState(false);
  const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral | null>(null);
  const [showTransit, setShowTransit] = useState(false);
  const [transitLayer, setTransitLayer] = useState<google.maps.TransitLayer | null>(null);
  const [apiKeyError, setApiKeyError] = useState(false);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const toggleGeolocation = () => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(pos);
          if (map) {
            map.panTo(pos);
            map.setZoom(14);
          }
        },
        () => {
          alert("Error: The Geolocation service failed.");
        }
      );
    } else {
      alert("Error: Your browser doesn't support geolocation.");
    }
  };

  useEffect(() => {
    if (map && showTransit) {
      const transit = new google.maps.TransitLayer();
      transit.setMap(map);
      setTransitLayer(transit);
    } else if (transitLayer) {
      transitLayer.setMap(null);
      setTransitLayer(null);
    }
  }, [map, showTransit]);

  const generateDailyRoute = useCallback(async (dayPlan: DayPlan) => {
    if (!isLoaded || !dayPlan.destinations || dayPlan.destinations.length === 0) return;

    const directionsService = new google.maps.DirectionsService();

    // Create waypoints for the route
    const waypoints = dayPlan.destinations.slice(1, -1).map(dest => ({
      location: new google.maps.LatLng(dest.coordinates[1], dest.coordinates[0]),
      stopover: true,
    }));

    const origin = new google.maps.LatLng(
      dayPlan.destinations[0].coordinates[1],
      dayPlan.destinations[0].coordinates[0]
    );
    const destination = new google.maps.LatLng(
      dayPlan.destinations[dayPlan.destinations.length - 1].coordinates[1],
      dayPlan.destinations[dayPlan.destinations.length - 1].coordinates[0]
    );

    try {
      const result = await directionsService.route({
        origin,
        destination,
        waypoints,
        travelMode: google.maps.TravelMode.DRIVING,
        optimizeWaypoints: true,
      });

      setDirections(result);
    } catch (error) {
      console.error("Error generating directions:", error);
    }
  }, [isLoaded]);

  const generateCompleteTripRoute = useCallback(async () => {
    if (!isLoaded || !dayByDayPlan || dayByDayPlan.length === 0) return;

    const directionsService = new google.maps.DirectionsService();

    // Collect all destinations in order
    const allDestinations: Destination[] = [];
    dayByDayPlan.forEach(dayPlan => {
      allDestinations.push(...dayPlan.destinations);
    });

    if (allDestinations.length < 2) return;

    const waypoints = allDestinations.slice(1, -1).map(dest => ({
      location: new google.maps.LatLng(dest.coordinates[1], dest.coordinates[0]),
      stopover: true,
    }));

    const origin = new google.maps.LatLng(
      allDestinations[0].coordinates[1],
      allDestinations[0].coordinates[0]
    );
    const destination = new google.maps.LatLng(
      allDestinations[allDestinations.length - 1].coordinates[1],
      allDestinations[allDestinations.length - 1].coordinates[0]
    );

    try {
      const result = await directionsService.route({
        origin,
        destination,
        waypoints,
        travelMode: google.maps.TravelMode.DRIVING,
        optimizeWaypoints: true,
      });

      setDirections(result);
    } catch (error) {
      console.error("Error generating complete trip route:", error);
    }
  }, [isLoaded, dayByDayPlan]);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY === "demo-key") {
      setApiKeyError(true);
      return;
    }

    if (isLoaded && dayByDayPlan && dayByDayPlan.length > 0 && !apiKeyError) {
      if (mapType === "daily" && selectedDay < dayByDayPlan.length) {
        generateDailyRoute(dayByDayPlan[selectedDay]);
      } else if (mapType === "complete") {
        generateCompleteTripRoute();
      }
    }
  }, [isLoaded, selectedDay, mapType, dayByDayPlan, generateDailyRoute, generateCompleteTripRoute, apiKeyError]);

  if (apiKeyError || loadError) {
    return (
      <Card className="bg-white/5 backdrop-blur-3xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
        <CardHeader className="p-8 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                <MapPin className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <CardTitle className="text-2xl font-black text-white tracking-tight uppercase">
                  Topological Summary
                </CardTitle>
                <CardDescription className="text-emerald-100/40 font-bold uppercase tracking-widest text-[10px]">
                  Neural path overview - Navigation offline
                </CardDescription>
              </div>
            </div>
            <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em]">
              Satellite Link Lost
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="space-y-8">
            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform">
                <Navigation className="h-12 w-12 text-emerald-400" />
              </div>
              <p className="text-emerald-100/40 text-xs font-medium leading-relaxed max-w-xl">
                🗺️ The interactive geometric layer requires active resonance with the global mapping grid.
                Synchronizing with your localized itinerary summary below.
              </p>
            </div>

            <Tabs value={mapType} onValueChange={(value) => setMapType(value as "daily" | "complete")} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 h-14">
                <TabsTrigger value="daily" className="rounded-xl data-[state=active]:bg-emerald-500 data-[state=active]:text-[#051109] text-white/40 font-black uppercase text-[10px] tracking-widest transition-all">
                  <Route className="h-4 w-4 mr-2" />
                  Daily Shards
                </TabsTrigger>
                <TabsTrigger value="complete" className="rounded-xl data-[state=active]:bg-emerald-500 data-[state=active]:text-[#051109] text-white/40 font-black uppercase text-[10px] tracking-widest transition-all">
                  <Navigation className="h-4 w-4 mr-2" />
                  Unified Path
                </TabsTrigger>
              </TabsList>

              <TabsContent value="daily" className="space-y-8 mt-8">
                <div className="flex flex-wrap gap-3 p-1 bg-white/5 rounded-2xl border border-white/5 w-fit">
                  {dayByDayPlan.map((dayPlan, index) => (
                    <Button
                      key={dayPlan.day}
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDay(index)}
                      className={`h-11 px-6 rounded-xl font-black transition-all ${selectedDay === index
                        ? "bg-emerald-500 text-[#051109] shadow-lg shadow-emerald-500/20"
                        : "text-emerald-100/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                        }`}
                    >
                      EPISODE {dayPlan.day}
                    </Button>
                  ))}
                </div>

                {dayByDayPlan[selectedDay] && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="bg-white/5 border-white/10 rounded-[2rem] overflow-hidden group/card shadow-xl">
                      <CardHeader className="pb-4 bg-white/5 border-b border-white/5">
                        <CardTitle className="text-xs flex items-center gap-3 font-black text-emerald-400 uppercase tracking-widest">
                          <Calendar className="h-4 w-4" />
                          Temporal Data
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-4">
                        <div className="flex items-center justify-between group/item">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-emerald-100/30" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100/30">Node</span>
                          </div>
                          <span className="font-black text-white text-sm">{dayByDayPlan[selectedDay].city}</span>
                        </div>
                        <div className="flex items-center justify-between group/item">
                          <div className="flex items-center gap-3">
                            <Clock className="h-4 w-4 text-emerald-100/30" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100/30">Coordinate Time</span>
                          </div>
                          <span className="font-black text-white text-sm">{dayByDayPlan[selectedDay].date}</span>
                        </div>
                        <div className="h-px bg-white/5 w-full my-2" />
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <DollarSign className="h-4 w-4 text-emerald-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Resource Leak</span>
                          </div>
                          <span className="font-black text-emerald-400 text-xl">₹{dayByDayPlan[selectedDay].estimatedDayCost}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/5 border-white/10 rounded-[2rem] overflow-hidden group/card shadow-xl">
                      <CardHeader className="pb-4 bg-white/5 border-b border-white/5">
                        <CardTitle className="text-xs flex items-center gap-3 font-black text-emerald-400 uppercase tracking-widest">
                          <Navigation className="h-4 w-4" />
                          Mapped Sequences
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="space-y-3 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                          {dayByDayPlan[selectedDay].destinations.map((dest, index) => (
                            <div key={index} className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                              <div className="w-6 h-6 flex-shrink-0 bg-emerald-500/10 rounded-lg flex items-center justify-center text-[10px] font-black text-emerald-400 border border-emerald-500/20">
                                {index + 1}
                              </div>
                              <span className="truncate text-xs font-black text-white uppercase tracking-tight flex-grow">{dest.name}</span>
                              <Badge className="bg-white/5 text-emerald-100/40 border-none text-[9px] font-bold px-2 py-0.5">
                                {dest.fee}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="complete" className="space-y-8 mt-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: "Total Spheres", value: dayByDayPlan.length, icon: Calendar },
                    { label: "Nodes Visited", value: dayByDayPlan.reduce((sum, day) => sum + (day.destinations?.length || 0), 0), icon: MapPin },
                    { label: "Sectors Covered", value: new Set(dayByDayPlan.map(day => day.city)).size, icon: Route },
                    { label: "Engine Mode", value: selectedTransport, icon: Navigation },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 group hover:bg-emerald-500/5 transition-all">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                          <stat.icon className="h-4 w-4 text-emerald-400" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-100/30">{stat.label}</span>
                      </div>
                      <div className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors uppercase truncate">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-white/[0.03] p-8 rounded-[2rem] border border-white/5">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-8 flex items-center gap-3">
                    <Route className="h-5 w-5" />
                    Telemetric Route Summary
                  </h4>
                  <div className="space-y-6 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                    {dayByDayPlan.map((day, dayIndex) => (
                      <div key={dayIndex} className="relative pl-10 group/line">
                        <div className="absolute left-0 top-0 w-8 h-8 bg-emerald-500/10 rounded-[10px] flex items-center justify-center font-black text-xs text-emerald-400 border border-emerald-500/20 z-10 group-hover/line:bg-emerald-500 group-hover/line:text-[#051109] transition-all">
                          {day.day}
                        </div>
                        {dayIndex < dayByDayPlan.length - 1 && (
                          <div className="absolute left-4 top-8 bottom-[-24px] w-px bg-white/5 z-0" />
                        )}
                        <div className="mb-2 flex items-center gap-4">
                          <span className="font-black text-white text-sm uppercase tracking-tight">{day.city}</span>
                          <div className="h-px flex-grow bg-white/5" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {day.destinations.map((dest, destIndex) => (
                            <div key={destIndex} className="bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-[9px] font-bold text-emerald-100/40 uppercase tracking-widest">
                              {dest.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!isLoaded && !apiKeyError) {
    return (
      <Card className="bg-white/5 backdrop-blur-3xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden p-8 flex flex-col items-center justify-center h-[500px]">
        <div className="animate-spin h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full mb-4"></div>
        <p className="text-emerald-500 font-black uppercase tracking-widest text-xs">Synchronizing Orbital Grids...</p>
      </Card>
    );
  }

  const currentDayPlan = dayByDayPlan[selectedDay];
  const allDestinations = dayByDayPlan.flatMap(day => day.destinations);

  // Heatmap Data (Simulated weight)
  const heatmapData = (isLoaded && typeof google !== 'undefined')
    ? allDestinations.map(d => ({
      location: new google.maps.LatLng(d.coordinates[1], d.coordinates[0]),
      weight: Math.random() * 10
    }))
    : [];

  return (
    <Card className="bg-white/5 backdrop-blur-3xl border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
      <CardHeader className="p-8 border-b border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <MapPin className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <CardTitle className="text-2xl font-black text-white tracking-tight uppercase">
                Geospatial Matrix
              </CardTitle>
              <CardDescription className="text-emerald-100/40 font-bold uppercase tracking-widest text-[10px]">
                Real-time topological sync active
              </CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`text-[9px] font-black uppercase tracking-widest h-10 px-4 rounded-xl border-white/10 ${showHeatmap ? 'bg-orange-500/20 border-orange-500/50 text-orange-400' : 'bg-white/5 text-emerald-100/40'}`}
            >
              <Activity className="h-3.5 w-3.5 mr-2" />
              {showHeatmap ? "Offline Heatmap" : "Tourist Density"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTransit(!showTransit)}
              className={`text-[9px] font-black uppercase tracking-widest h-10 px-4 rounded-xl border-white/10 ${showTransit ? 'bg-blue-500/20 border-blue-500/50 text-blue-400' : 'bg-white/5 text-emerald-100/40'}`}
            >
              <Navigation className="h-3.5 w-3.5 mr-2" />
              {showTransit ? "Hide Transit" : "Transport Overlay"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={toggleGeolocation}
              className="text-[9px] font-black uppercase tracking-widest h-10 px-4 rounded-xl border-white/10 bg-white/5 text-emerald-100/40 hover:bg-emerald-500/10 hover:text-emerald-400 transition-all"
            >
              <PersonStanding className="h-3.5 w-3.5 mr-2" />
              Sync My Presence
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <Tabs value={mapType} onValueChange={(value) => setMapType(value as "daily" | "complete")} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 h-14">
            <TabsTrigger value="daily" className="rounded-xl data-[state=active]:bg-emerald-500 data-[state=active]:text-[#051109] text-white/40 font-black uppercase text-[10px] tracking-widest transition-all">
              <Route className="h-4 w-4 mr-2" />
              Daily Manifest
            </TabsTrigger>
            <TabsTrigger value="complete" className="rounded-xl data-[state=active]:bg-emerald-500 data-[state=active]:text-[#051109] text-white/40 font-black uppercase text-[10px] tracking-widest transition-all">
              <Navigation className="h-4 w-4 mr-2" />
              Unified Path
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="mt-8 space-y-6">
            <div className="flex flex-wrap gap-3 p-1 bg-white/5 rounded-2xl border border-white/5 w-fit">
              {dayByDayPlan.map((dayPlan, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDay(index)}
                  className={`h-11 px-6 rounded-xl font-black transition-all ${selectedDay === index
                    ? "bg-emerald-500 text-[#051109] shadow-lg shadow-emerald-500/20"
                    : "text-emerald-100/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                    }`}
                >
                  PHASE {dayPlan.day}
                </Button>
              ))}
            </div>

            {currentDayPlan && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 group hover:bg-emerald-500/5 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/10 rounded-xl">
                      <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30">Temporal Core</span>
                  </div>
                  <div className="text-xl font-black text-white uppercase">{currentDayPlan.city}</div>
                  <p className="text-[10px] text-emerald-100/30 font-bold uppercase tracking-widest mt-1">{currentDayPlan.date}</p>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 group hover:bg-emerald-500/5 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/10 rounded-xl">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30">Active Nodes</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentDayPlan.destinations.map((dest, idx) => (
                      <Badge key={idx} className="bg-emerald-500/10 text-emerald-400 border-none text-[9px] font-black px-2 py-1 uppercase">{dest.name}</Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 group hover:bg-emerald-500/5 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/10 rounded-xl">
                      <Navigation className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30">Spatial Dynamics</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-black text-emerald-100/20 uppercase">Distance</p>
                      <p className="text-lg font-black text-white">{currentDayPlan.totalDistance} KM</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-emerald-100/20 uppercase">Transport</p>
                      <p className="text-lg font-black text-white uppercase">{selectedTransport}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="complete" className="mt-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Temporal Span", value: `${dayByDayPlan.length} Days`, icon: Calendar },
                { label: "Neural Nodes", value: allDestinations.length, icon: MapPin },
                { label: "Sectors", value: new Set(dayByDayPlan.map(d => d.city)).size, icon: Route },
                { label: "Total Topology", value: `${dayByDayPlan.reduce((acc, d) => acc + (d.totalDistance || 0), 0)} km`, icon: Navigation }
              ].map((stat, i) => (
                <div key={i} className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 group hover:bg-emerald-500/5 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/30">{stat.label}</span>
                  </div>
                  <div className="text-xl font-black text-white uppercase">{stat.value}</div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative h-[500px]">
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={mapType === "daily" ? 12 : 8}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={{
              styles: [
                { featureType: "all", elementType: "labels.text.fill", stylers: [{ color: "#ffffff" }, { weight: "0.1" }] },
                { featureType: "all", elementType: "labels.text.stroke", stylers: [{ visibility: "off" }] },
                { featureType: "landscape", elementType: "all", stylers: [{ color: "#051109" }] },
                { featureType: "poi", elementType: "all", stylers: [{ visibility: "off" }] },
                { featureType: "road", elementType: "all", stylers: [{ color: "#0a2212" }] },
                { featureType: "transit", elementType: "all", stylers: [{ visibility: "off" }] },
                { featureType: "water", elementType: "all", stylers: [{ color: "#0d2d18" }] }
              ],
              disableDefaultUI: true,
              zoomControl: true,
            }}
          >
            {showHeatmap && isLoaded && (
              <HeatmapLayer
                data={heatmapData}
                options={{ radius: 40, opacity: 0.6 }}
              />
            )}

            {userLocation && (
              <Marker
                position={userLocation}
                label={{ text: "YOU", color: "#3b82f6", fontWeight: "900", fontSize: "10px" }}
              />
            )}

            {directions && (
              <DirectionsRenderer
                directions={directions}
                options={{
                  polylineOptions: {
                    strokeColor: "#10b981",
                    strokeWeight: 5,
                    strokeOpacity: 0.8
                  },
                  markerOptions: { visible: false }
                }}
              />
            )}

            {(mapType === "daily" ? currentDayPlan?.destinations : allDestinations)?.map((destination, index) => (
              <Marker
                key={index}
                position={{
                  lat: destination.coordinates[1],
                  lng: destination.coordinates[0],
                }}
                title={destination.name}
                onClick={() => setSelectedMarker(destination)}
                icon={{
                  path: google.maps.SymbolPath.CIRCLE,
                  fillColor: "#10b981",
                  fillOpacity: 1,
                  strokeWeight: 2,
                  strokeColor: "#ffffff",
                  scale: 10,
                }}
                label={{
                  text: `${index + 1}`,
                  color: "#051109",
                  fontSize: "10px",
                  fontWeight: "900",
                }}
              />
            ))}

            {selectedMarker && (
              <InfoWindow
                position={{
                  lat: selectedMarker.coordinates[1],
                  lng: selectedMarker.coordinates[0],
                }}
                onCloseClick={() => setSelectedMarker(null)}
              >
                <div className="p-4 bg-[#051109] text-white border border-emerald-500/20 rounded-2xl min-w-[200px]">
                  <h3 className="font-black text-sm uppercase tracking-tight text-emerald-400 mb-1">{selectedMarker.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-none text-[8px] font-black uppercase px-2 py-0.5">
                      {selectedMarker.category}
                    </Badge>
                  </div>
                  <div className="h-px bg-white/5 w-full mb-3" />
                  <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">{selectedMarker.city}</div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </div>
      </CardContent>
    </Card>
  );
}