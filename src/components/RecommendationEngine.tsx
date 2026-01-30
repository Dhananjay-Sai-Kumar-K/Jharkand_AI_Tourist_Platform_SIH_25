"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Clock, 
  DollarSign,
  MapPin,
  Star,
  Users,
  Leaf,
  Zap,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Calendar
} from "lucide-react";

interface Recommendation {
  id: string;
  destination: string;
  score: number;
  reasons: string[];
  matchScore: {
    interests: number;
    budget: number;
    time: number;
    accessibility: number;
  };
  estimatedCost: number;
  estimatedTime: number;
  ecoImpact: number;
  culturalValue: number;
}

interface OptimizationConstraint {
  type: "time" | "budget" | "energy" | "distance";
  weight: number;
  current: number;
  maximum: number;
}

interface ItineraryDay {
  day: number;
  activities: {
    time: string;
    activity: string;
    location: string;
    duration: number;
    cost: number;
    transportation: string;
  }[];
  totalCost: number;
  totalTime: number;
  satisfaction: number;
}

export default function RecommendationEngine() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [constraints, setConstraints] = useState<OptimizationConstraint[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationProgress, setOptimizationProgress] = useState(0);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("multi-objective");

  // Mock data initialization
  useEffect(() => {
    // Initialize mock recommendations
    const mockRecommendations: Recommendation[] = [
      {
        id: "1",
        destination: "Betla National Park",
        score: 92,
        reasons: ["Perfect match for wildlife interests", "Within budget range", "Eco-friendly destination"],
        matchScore: {
          interests: 95,
          budget: 88,
          time: 90,
          accessibility: 85
        },
        estimatedCost: 2500,
        estimatedTime: 8,
        ecoImpact: 90,
        culturalValue: 75
      },
      {
        id: "2",
        destination: "Netarhat",
        score: 88,
        reasons: ["Scenic beauty matches preferences", "Budget-friendly", "Cultural significance"],
        matchScore: {
          interests: 85,
          budget: 92,
          time: 88,
          accessibility: 75
        },
        estimatedCost: 1800,
        estimatedTime: 6,
        ecoImpact: 85,
        culturalValue: 80
      },
      {
        id: "3",
        destination: "Hundru Falls",
        score: 85,
        reasons: ["Nature photography opportunity", "Adventure activities", "Cultural connection"],
        matchScore: {
          interests: 90,
          budget: 85,
          time: 80,
          accessibility: 70
        },
        estimatedCost: 1200,
        estimatedTime: 4,
        ecoImpact: 80,
        culturalValue: 70
      },
      {
        id: "4",
        destination: "Deoghar",
        score: 78,
        reasons: ["Spiritual significance", "Cultural heritage", "Accessibility features"],
        matchScore: {
          interests: 70,
          budget: 80,
          time: 85,
          accessibility: 95
        },
        estimatedCost: 3000,
        estimatedTime: 10,
        ecoImpact: 60,
        culturalValue: 95
      },
      {
        id: "5",
        destination: "Tribal Research Institute",
        score: 75,
        reasons: ["Cultural education", "Educational value", "Tribal heritage"],
        matchScore: {
          interests: 80,
          budget: 90,
          time: 70,
          accessibility: 90
        },
        estimatedCost: 500,
        estimatedTime: 3,
        ecoImpact: 85,
        culturalValue: 90
      }
    ];

    // Initialize constraints
    const mockConstraints: OptimizationConstraint[] = [
      {
        type: "time",
        weight: 30,
        current: 0,
        maximum: 24 // hours
      },
      {
        type: "budget",
        weight: 25,
        current: 0,
        maximum: 10000 // INR
      },
      {
        type: "energy",
        weight: 20,
        current: 0,
        maximum: 100 // energy level
      },
      {
        type: "distance",
        weight: 25,
        current: 0,
        maximum: 200 // km
      }
    ];

    // Initialize sample itinerary
    const mockItinerary: ItineraryDay[] = [
      {
        day: 1,
        activities: [
          {
            time: "08:00",
            activity: "Breakfast at local homestay",
            location: "Ranchi",
            duration: 60,
            cost: 200,
            transportation: "Walk"
          },
          {
            time: "09:30",
            activity: "Travel to Betla National Park",
            location: "En route to Betla",
            duration: 120,
            cost: 800,
            transportation: "Taxi"
          },
          {
            time: "12:00",
            activity: "Wildlife Safari",
            location: "Betla National Park",
            duration: 180,
            cost: 1000,
            transportation: "Jeep"
          },
          {
            time: "15:30",
            activity: "Tribal village visit",
            location: "Near Betla",
            duration: 120,
            cost: 300,
            transportation: "Walk"
          },
          {
            time: "18:00",
            activity: "Return to homestay",
            location: "Ranchi",
            duration: 120,
            cost: 800,
            transportation: "Taxi"
          }
        ],
        totalCost: 3100,
        totalTime: 9,
        satisfaction: 92
      },
      {
        day: 2,
        activities: [
          {
            time: "06:00",
            activity: "Travel to Netarhat",
            location: "En route to Netarhat",
            duration: 156,
            cost: 1200,
            transportation: "Bus"
          },
          {
            time: "09:00",
            activity: "Sunrise viewing",
            location: "Netarhat",
            duration: 60,
            cost: 0,
            transportation: "Walk"
          },
          {
            time: "10:30",
            activity: "Nature trekking",
            location: "Netarhat hills",
            duration: 180,
            cost: 200,
            transportation: "Walk"
          },
          {
            time: "14:00",
            activity: "Local lunch",
            location: "Netarhat",
            duration: 60,
            cost: 150,
            transportation: "Walk"
          },
          {
            time: "16:00",
            activity: "Photography session",
            location: "Netarhat viewpoints",
            duration: 120,
            cost: 100,
            transportation: "Walk"
          },
          {
            time: "18:30",
            activity: "Return to Ranchi",
            location: "En route to Ranchi",
            duration: 156,
            cost: 1200,
            transportation: "Bus"
          }
        ],
        totalCost: 2850,
        totalTime: 10,
        satisfaction: 88
      }
    ];

    setRecommendations(mockRecommendations);
    setConstraints(mockConstraints);
    setItinerary(mockItinerary);
  }, []);

  const handleOptimize = () => {
    setIsOptimizing(true);
    setOptimizationProgress(0);

    // Simulate optimization process
    const interval = setInterval(() => {
      setOptimizationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsOptimizing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getAlgorithmDescription = (algorithm: string) => {
    switch (algorithm) {
      case "multi-objective":
        return "Balances multiple objectives like cost, time, and satisfaction";
      case "genetic":
        return "Uses evolutionary algorithms to find optimal solutions";
      case "reinforcement":
        return "Learns from user feedback to improve recommendations";
      case "constraint":
        return "Focuses on satisfying hard constraints first";
      default:
        return "Optimizes recommendations based on selected criteria";
    }
  };

  const getConstraintIcon = (type: string) => {
    switch (type) {
      case "time":
        return <Clock className="h-4 w-4" />;
      case "budget":
        return <DollarSign className="h-4 w-4" />;
      case "energy":
        return <Zap className="h-4 w-4" />;
      case "distance":
        return <MapPin className="h-4 w-4" />;
      default:
        return <Target className="h-4 w-4" />;
    }
  };

  const getConstraintLabel = (type: string) => {
    switch (type) {
      case "time":
        return "Time Constraint";
      case "budget":
        return "Budget Constraint";
      case "energy":
        return "Energy Level";
      case "distance":
        return "Distance Limit";
      default:
        return "Constraint";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Recommendation & Optimization Engine</h1>
        <p className="text-gray-600 mb-6">
          AI-powered destination recommendations with intelligent optimization algorithms
        </p>
      </div>

      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
          <TabsTrigger value="itinerary">Generated Itinerary</TabsTrigger>
          <TabsTrigger value="algorithms">Algorithms</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-600" />
                    AI-Powered Recommendations
                  </CardTitle>
                  <CardDescription>
                    Destinations ranked by match score with your preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recommendations
                      .sort((a, b) => b.score - a.score)
                      .map((rec, index) => (
                        <Card key={rec.id} className="border-l-4 border-l-purple-500">
                          <CardContent className="pt-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-semibold text-lg">{rec.destination}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    <span className="font-medium">{rec.score}%</span>
                                  </div>
                                  <Badge variant="secondary">#{index + 1}</Badge>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-gray-600">
                                  <DollarSign className="h-3 w-3 inline" />
                                  {rec.estimatedCost}
                                </div>
                                <div className="text-sm text-gray-600">
                                  <Clock className="h-3 w-3 inline" />
                                  {rec.estimatedTime}h
                                </div>
                              </div>
                            </div>

                            <div className="mb-3">
                              <p className="text-sm text-gray-600 mb-2">Why recommended:</p>
                              <ul className="text-sm text-gray-700 space-y-1">
                                {rec.reasons.map((reason, idx) => (
                                  <li key={idx} className="flex items-center gap-2">
                                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                                    {reason}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-3">
                              <div>
                                <p className="text-xs text-gray-600 mb-1">Match Scores</p>
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span>Interests</span>
                                    <span>{rec.matchScore.interests}%</span>
                                  </div>
                                  <Progress value={rec.matchScore.interests} className="h-1" />
                                  <div className="flex justify-between text-xs">
                                    <span>Budget</span>
                                    <span>{rec.matchScore.budget}%</span>
                                  </div>
                                  <Progress value={rec.matchScore.budget} className="h-1" />
                                  <div className="flex justify-between text-xs">
                                    <span>Time</span>
                                    <span>{rec.matchScore.time}%</span>
                                  </div>
                                  <Progress value={rec.matchScore.time} className="h-1" />
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-600 mb-1">Impact Metrics</p>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <Leaf className="h-3 w-3 text-green-500" />
                                    <span className="text-xs">Eco: {rec.ecoImpact}%</span>
                                  </div>
                                  <Progress value={rec.ecoImpact} className="h-1" />
                                  <div className="flex items-center gap-2">
                                    <Users className="h-3 w-3 text-blue-500" />
                                    <span className="text-xs">Culture: {rec.culturalValue}%</span>
                                  </div>
                                  <Progress value={rec.culturalValue} className="h-1" />
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    Optimization Constraints
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {constraints.map((constraint) => (
                      <div key={constraint.type}>
                        <div className="flex items-center gap-2 mb-2">
                          {getConstraintIcon(constraint.type)}
                          <span className="text-sm font-medium">
                            {getConstraintLabel(constraint.type)}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {constraint.weight}%
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Current</span>
                            <span>
                              {constraint.current} / {constraint.maximum}
                              {constraint.type === "time" ? "h" : constraint.type === "budget" ? "₹" : constraint.type === "distance" ? "km" : ""}
                            </span>
                          </div>
                          <Progress 
                            value={(constraint.current / constraint.maximum) * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Recommendation Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <p>
                        <strong>Top Match:</strong> Betla National Park aligns perfectly with your wildlife interests
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <p>
                        <strong>Budget Optimized:</strong> Netarhat offers the best value for money
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <p>
                        <strong>Cultural Focus:</strong> Deoghar provides the richest cultural experience
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-orange-600" />
                Optimization Engine
              </CardTitle>
              <CardDescription>
                Fine-tune your itinerary with advanced optimization algorithms
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-4">Constraint Weights</h4>
                  <div className="space-y-4">
                    {constraints.map((constraint) => (
                      <div key={constraint.type}>
                        <div className="flex items-center gap-2 mb-2">
                          {getConstraintIcon(constraint.type)}
                          <span className="text-sm font-medium">
                            {getConstraintLabel(constraint.type)}
                          </span>
                        </div>
                        <Slider
                          value={[constraint.weight]}
                          onValueChange={(value) => {
                            setConstraints(prev => 
                              prev.map(c => 
                                c.type === constraint.type 
                                  ? { ...c, weight: value[0] }
                                  : c
                              )
                            );
                          }}
                          max={100}
                          min={0}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>0%</span>
                          <span className="font-medium">{constraint.weight}%</span>
                          <span>100%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Optimization Status</h4>
                  <div className="space-y-4">
                    {isOptimizing ? (
                      <div className="text-center">
                        <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
                        <p className="text-sm text-gray-600 mb-2">Optimizing itinerary...</p>
                        <Progress value={optimizationProgress} className="w-full" />
                        <p className="text-xs text-gray-500 mt-2">{optimizationProgress}% complete</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-4" />
                        <p className="text-sm text-gray-600 mb-4">Ready to optimize</p>
                        <Button onClick={handleOptimize} className="w-full">
                          Optimize Itinerary
                        </Button>
                      </div>
                    )}

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h5 className="font-medium text-sm mb-2">Current Optimization Metrics</h5>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span>Cost Efficiency:</span>
                          <span className="font-medium">87%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Time Utilization:</span>
                          <span className="font-medium">92%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Satisfaction Score:</span>
                          <span className="font-medium">90%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Eco-Friendliness:</span>
                          <span className="font-medium">85%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="itinerary" className="mt-6">
          <div className="space-y-6">
            {itinerary.map((day) => (
              <Card key={day.day}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      Day {day.day}
                    </span>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        ₹{day.totalCost}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {day.totalTime}h
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        {day.satisfaction}%
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {day.activities.map((activity, index) => (
                      <div key={index} className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm font-medium min-w-16">{activity.time}</div>
                        <div className="flex-1">
                          <h4 className="font-medium">{activity.activity}</h4>
                          <p className="text-sm text-gray-600">{activity.location}</p>
                        </div>
                        <div className="text-right text-sm">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Clock className="h-3 w-3" />
                            {activity.duration}m
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <DollarSign className="h-3 w-3" />
                            ₹{activity.cost}
                          </div>
                          <Badge variant="outline" className="text-xs mt-1">
                            {activity.transportation}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="algorithms" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  Available Algorithms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { id: "multi-objective", name: "Multi-Objective Optimization", description: "Balances multiple conflicting objectives" },
                    { id: "genetic", name: "Genetic Algorithm", description: "Evolutionary approach for complex optimization" },
                    { id: "reinforcement", name: "Reinforcement Learning", description: "Learns from user feedback over time" },
                    { id: "constraint", name: "Constraint Satisfaction", description: "Focuses on meeting hard constraints" }
                  ].map((algorithm) => (
                    <div
                      key={algorithm.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedAlgorithm === algorithm.id
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedAlgorithm(algorithm.id)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{algorithm.name}</h4>
                        {selectedAlgorithm === algorithm.id && (
                          <CheckCircle2 className="h-4 w-4 text-purple-600" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{algorithm.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  Algorithm Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">
                      {selectedAlgorithm === "multi-objective" && "Multi-Objective Optimization"}
                      {selectedAlgorithm === "genetic" && "Genetic Algorithm"}
                      {selectedAlgorithm === "reinforcement" && "Reinforcement Learning"}
                      {selectedAlgorithm === "constraint" && "Constraint Satisfaction"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {getAlgorithmDescription(selectedAlgorithm)}
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-medium text-sm mb-2">How it works:</h5>
                    <ul className="text-xs space-y-1">
                      {selectedAlgorithm === "multi-objective" && (
                        <>
                          <li>• Evaluates multiple objectives simultaneously</li>
                          <li>• Uses Pareto optimization for trade-off analysis</li>
                          <li>• Provides diverse solution options</li>
                          <li>• Adapts to user preference changes</li>
                        </>
                      )}
                      {selectedAlgorithm === "genetic" && (
                        <>
                          <li>• Uses population-based evolutionary search</li>
                          <li>• Applies crossover and mutation operations</li>
                          <li>• Selects best solutions through fitness evaluation</li>
                          <li>• Handles complex, non-linear problems</li>
                        </>
                      )}
                      {selectedAlgorithm === "reinforcement" && (
                        <>
                          <li>• Learns from user interactions and feedback</li>
                          <li>• Uses reward signals to improve recommendations</li>
                          <li>• Adapts to changing user preferences</li>
                          <li>• Continuously improves over time</li>
                        </>
                      )}
                      {selectedAlgorithm === "constraint" && (
                        <>
                          <li>• Prioritizes hard constraint satisfaction</li>
                          <li>• Uses backtracking and propagation techniques</li>
                          <li>• Ensures feasibility of all solutions</li>
                          <li>• Optimizes within feasible solution space</li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h5 className="font-medium text-sm mb-2">Best for:</h5>
                    <p className="text-xs text-gray-700">
                      {selectedAlgorithm === "multi-objective" && "Users who want to balance multiple factors like cost, time, and experience quality"}
                      {selectedAlgorithm === "genetic" && "Complex itineraries with many destinations and constraints"}
                      {selectedAlgorithm === "reinforcement" && "Frequent travelers who want increasingly personalized recommendations"}
                      {selectedAlgorithm === "constraint" && "Users with strict requirements like budget limits or time constraints"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}