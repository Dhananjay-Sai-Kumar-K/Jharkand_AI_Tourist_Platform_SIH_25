"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Star,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  CheckCircle,
  Target,
  Calendar,
  MapPin,
  DollarSign,
  Leaf,
  Heart,
  RefreshCw,
  Download,
  Filter,
  Eye,
  Clock,
  Activity,
  Zap
} from "lucide-react";

interface FeedbackData {
  id: string;
  type: "rating" | "review" | "suggestion" | "complaint";
  category: string;
  content: string;
  rating?: number;
  sentiment: "positive" | "neutral" | "negative";
  source: string;
  timestamp: Date;
  location?: string;
  destination?: string;
  resolved: boolean;
  actionTaken?: string;
}

interface AnalyticsData {
  totalVisitors: number;
  totalRevenue: number;
  averageRating: number;
  satisfactionRate: number;
  popularDestinations: {
    name: string;
    visitors: number;
    rating: number;
    revenue: number;
  }[];
  visitorDemographics: {
    age: string;
    count: number;
    percentage: number;
  }[];
  feedbackSummary: {
    total: number;
    positive: number;
    neutral: number;
    negative: number;
    resolved: number;
    pending: number;
  };
  monthlyTrends: {
    month: string;
    visitors: number;
    revenue: number;
    rating: number;
  }[];
  serviceQuality: {
    category: string;
    rating: number;
    trend: "up" | "down" | "stable";
    feedback: number;
  }[];
}

interface RecommendationInsight {
  id: string;
  type: "improvement" | "opportunity" | "alert";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  impact: string;
  suggestedAction: string;
  confidence: number;
  category: string;
}

export default function AnalyticsFeedbackDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [feedbackData, setFeedbackData] = useState<FeedbackData[]>([]);
  const [insights, setInsights] = useState<RecommendationInsight[]>([]);
  const [timeRange, setTimeRange] = useState("30d");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initialize mock data
    const mockAnalyticsData: AnalyticsData = {
      totalVisitors: 45230,
      totalRevenue: 22500000,
      averageRating: 4.6,
      satisfactionRate: 87,
      popularDestinations: [
        { name: "Betla National Park", visitors: 12500, rating: 4.8, revenue: 6250000 },
        { name: "Netarhat", visitors: 8900, rating: 4.5, revenue: 4450000 },
        { name: "Hundru Falls", visitors: 7800, rating: 4.3, revenue: 2340000 },
        { name: "Deoghar", visitors: 15600, rating: 4.7, revenue: 7800000 },
        { name: "Tribal Research Institute", visitors: 430, rating: 4.2, revenue: 86000 }
      ],
      visitorDemographics: [
        { age: "18-25", count: 8920, percentage: 19.7 },
        { age: "26-35", count: 15680, percentage: 34.7 },
        { age: "36-45", count: 11320, percentage: 25.0 },
        { age: "46-55", count: 6780, percentage: 15.0 },
        { age: "55+", count: 2530, percentage: 5.6 }
      ],
      feedbackSummary: {
        total: 3420,
        positive: 2680,
        neutral: 520,
        negative: 220,
        resolved: 3150,
        pending: 270
      },
      monthlyTrends: [
        { month: "Jan", visitors: 3200, revenue: 1600000, rating: 4.5 },
        { month: "Feb", visitors: 3800, revenue: 1900000, rating: 4.6 },
        { month: "Mar", visitors: 4500, revenue: 2250000, rating: 4.7 },
        { month: "Apr", visitors: 5200, revenue: 2600000, rating: 4.6 },
        { month: "May", visitors: 4800, revenue: 2400000, rating: 4.5 },
        { month: "Jun", visitors: 4200, revenue: 2100000, rating: 4.4 }
      ],
      serviceQuality: [
        { category: "Accommodation", rating: 4.5, trend: "up", feedback: 890 },
        { category: "Transportation", rating: 4.2, trend: "stable", feedback: 650 },
        { category: "Local Guides", rating: 4.8, trend: "up", feedback: 520 },
        { category: "Food & Dining", rating: 4.3, trend: "down", feedback: 780 },
        { category: "Activities", rating: 4.6, trend: "up", feedback: 580 }
      ]
    };

    const mockFeedbackData: FeedbackData[] = [
      {
        id: "1",
        type: "rating",
        category: "Accommodation",
        content: "Excellent stay at tribal homestay. Very authentic experience.",
        rating: 5,
        sentiment: "positive",
        source: "Mobile App",
        timestamp: new Date("2024-01-15T10:30:00Z"),
        location: "Betla",
        destination: "Betla National Park",
        resolved: true,
        actionTaken: "Shared feedback with homestay owner"
      },
      {
        id: "2",
        type: "review",
        category: "Transportation",
        content: "Bus service was delayed by 2 hours. Need better scheduling.",
        rating: 2,
        sentiment: "negative",
        source: "Website",
        timestamp: new Date("2024-01-14T14:20:00Z"),
        location: "Ranchi",
        destination: "Netarhat",
        resolved: false
      },
      {
        id: "3",
        type: "suggestion",
        category: "Activities",
        content: "Would love to see more traditional craft workshops available.",
        sentiment: "positive",
        source: "Mobile App",
        timestamp: new Date("2024-01-13T16:45:00Z"),
        location: "Dumka",
        destination: "Tribal Research Institute",
        resolved: true,
        actionTaken: "Added new workshop schedule"
      },
      {
        id: "4",
        type: "complaint",
        category: "Food & Dining",
        content: "Limited vegetarian options at local restaurants.",
        rating: 3,
        sentiment: "negative",
        source: "Mobile App",
        timestamp: new Date("2024-01-12T12:30:00Z"),
        location: "Deoghar",
        destination: "Deoghar Temple",
        resolved: true,
        actionTaken: "Coordinated with restaurants for more options"
      }
    ];

    const mockInsights: RecommendationInsight[] = [
      {
        id: "1",
        type: "improvement",
        priority: "high",
        title: "Transportation Delays Impacting Satisfaction",
        description: "25% increase in negative feedback related to transportation delays",
        impact: "High impact on visitor satisfaction and repeat visits",
        suggestedAction: "Implement real-time tracking and alternative transport options",
        confidence: 85,
        category: "Transportation"
      },
      {
        id: "2",
        type: "opportunity",
        priority: "medium",
        title: "Growing Interest in Cultural Workshops",
        description: "40% increase in requests for traditional craft workshops",
        impact: "Additional revenue stream and enhanced visitor experience",
        suggestedAction: "Expand workshop offerings and promote through AI recommendations",
        confidence: 78,
        category: "Activities"
      },
      {
        id: "3",
        type: "alert",
        priority: "high",
        title: "Declining Food Service Quality",
        description: "15% decrease in food service ratings over the last month",
        impact: "Negative impact on overall visitor satisfaction",
        suggestedAction: "Review food service providers and implement quality standards",
        confidence: 92,
        category: "Food & Dining"
      },
      {
        id: "4",
        type: "opportunity",
        priority: "medium",
        title: "Eco-Tourism Trend Growing",
        description: "35% increase in visitors requesting eco-friendly accommodations",
        impact: "Position Jharkhand as sustainable tourism destination",
        suggestedAction: "Certify more eco-friendly properties and promote green tourism",
        confidence: 88,
        category: "Sustainability"
      }
    ];

    setAnalyticsData(mockAnalyticsData);
    setFeedbackData(mockFeedbackData);
    setInsights(mockInsights);
  }, []);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600 bg-green-100";
      case "negative":
        return "text-red-600 bg-red-100";
      case "neutral":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500 bg-red-50";
      case "medium":
        return "border-yellow-500 bg-yellow-50";
      case "low":
        return "border-blue-500 bg-blue-50";
      default:
        return "border-gray-500 bg-gray-50";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down":
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
      case "stable":
        return <Target className="h-4 w-4 text-blue-500" />;
      default:
        return <Target className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 1000000).toFixed(1)}M`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analytics & Feedback Dashboard</h1>
            <p className="text-gray-600">Real-time insights and continuous improvement analytics</p>
          </div>
          <div className="flex items-center gap-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {analyticsData && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Visitors</p>
                    <p className="text-2xl font-bold">{analyticsData.totalVisitors.toLocaleString()}</p>
                    <p className="text-xs text-green-600">+12% from last period</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(analyticsData.totalRevenue)}</p>
                    <p className="text-xs text-green-600">+18% from last period</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Average Rating</p>
                    <p className="text-2xl font-bold">{analyticsData.averageRating}/5</p>
                    <p className="text-xs text-green-600">+0.2 from last period</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Heart className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Satisfaction Rate</p>
                    <p className="text-2xl font-bold">{analyticsData.satisfactionRate}%</p>
                    <p className="text-xs text-green-600">+5% from last period</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
              <TabsTrigger value="demographics">Demographics</TabsTrigger>
              <TabsTrigger value="quality">Service Quality</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      Popular Destinations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.popularDestinations.map((destination, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-medium">{destination.name}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {destination.visitors.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3" />
                                {destination.rating}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{formatCurrency(destination.revenue)}</p>
                            <Progress value={(destination.visitors / analyticsData.totalVisitors) * 100} className="w-20 h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      Monthly Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.monthlyTrends.map((trend, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">{trend.month}</span>
                            <div className="flex items-center gap-4">
                              <span>{trend.visitors.toLocaleString()} visitors</span>
                              <span>{formatCurrency(trend.revenue)}</span>
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3" />
                                {trend.rating}
                              </span>
                            </div>
                          </div>
                          <Progress value={(trend.visitors / Math.max(...analyticsData.monthlyTrends.map(t => t.visitors))) * 100} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                    Feedback Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-5 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{analyticsData.feedbackSummary.total}</div>
                      <div className="text-sm text-gray-600">Total Feedback</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">{analyticsData.feedbackSummary.positive}</div>
                      <div className="text-sm text-gray-600">Positive</div>
                      <Progress value={(analyticsData.feedbackSummary.positive / analyticsData.feedbackSummary.total) * 100} className="h-2 mt-1" />
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-600">{analyticsData.feedbackSummary.neutral}</div>
                      <div className="text-sm text-gray-600">Neutral</div>
                      <Progress value={(analyticsData.feedbackSummary.neutral / analyticsData.feedbackSummary.total) * 100} className="h-2 mt-1" />
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600">{analyticsData.feedbackSummary.negative}</div>
                      <div className="text-sm text-gray-600">Negative</div>
                      <Progress value={(analyticsData.feedbackSummary.negative / analyticsData.feedbackSummary.total) * 100} className="h-2 mt-1" />
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">{analyticsData.feedbackSummary.resolved}</div>
                      <div className="text-sm text-gray-600">Resolved</div>
                      <Progress value={(analyticsData.feedbackSummary.resolved / analyticsData.feedbackSummary.total) * 100} className="h-2 mt-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="feedback" className="mt-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                        Recent Feedback
                      </CardTitle>
                      <CardDescription>
                        Latest visitor feedback and reviews
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {feedbackData.map((feedback) => (
                          <div key={feedback.id} className="border rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <Badge variant="outline">{feedback.type}</Badge>
                                <Badge variant="secondary">{feedback.category}</Badge>
                                <Badge className={getSentimentColor(feedback.sentiment)}>
                                  {feedback.sentiment}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                {feedback.rating && (
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    <span className="text-sm">{feedback.rating}</span>
                                  </div>
                                )}
                                {feedback.resolved ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <Clock className="h-4 w-4 text-yellow-500" />
                                )}
                              </div>
                            </div>
                            
                            <p className="text-sm text-gray-700 mb-3">{feedback.content}</p>
                            
                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(feedback.timestamp)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {feedback.location}
                                </span>
                                <span>{feedback.source}</span>
                              </div>
                              {feedback.actionTaken && (
                                <span className="text-green-600">Action taken</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-green-600" />
                        Feedback Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Feedback by Category</h4>
                          <div className="space-y-2">
                            {[
                              { category: "Accommodation", count: 890, color: "bg-blue-500" },
                              { category: "Transportation", count: 650, color: "bg-green-500" },
                              { category: "Activities", count: 580, color: "bg-yellow-500" },
                              { category: "Food & Dining", count: 780, color: "bg-red-500" },
                              { category: "Local Guides", count: 520, color: "bg-purple-500" }
                            ].map((item) => (
                              <div key={item.category} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>{item.category}</span>
                                  <span>{item.count}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className={`${item.color} h-2 rounded-full`}
                                    style={{ width: `${(item.count / Math.max(...[890, 650, 580, 780, 520])) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Resolution Rate</h4>
                          <div className="text-center">
                            <div className="text-3xl font-bold text-green-600">
                              {Math.round((analyticsData.feedbackSummary.resolved / analyticsData.feedbackSummary.total) * 100)}%
                            </div>
                            <Progress value={(analyticsData.feedbackSummary.resolved / analyticsData.feedbackSummary.total) * 100} className="h-3 mt-2" />
                            <p className="text-xs text-gray-600 mt-1">Feedback resolution rate</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="mt-6">
              <div className="space-y-4">
                {insights.map((insight) => (
                  <Card key={insight.id} className={`border-l-4 ${getPriorityColor(insight.priority)}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            {insight.type === "improvement" && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                            {insight.type === "opportunity" && <TrendingUp className="h-5 w-5 text-green-500" />}
                            {insight.type === "alert" && <Zap className="h-5 w-5 text-red-500" />}
                            {insight.title}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{insight.category}</Badge>
                            <Badge className={getPriorityColor(insight.priority)}>
                              {insight.priority} priority
                            </Badge>
                            <Badge variant="secondary">{insight.confidence}% confidence</Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <p className="text-sm text-gray-700">{insight.description}</p>
                        
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <h4 className="font-medium text-sm mb-1">Impact:</h4>
                          <p className="text-sm text-blue-700">{insight.impact}</p>
                        </div>
                        
                        <div className="bg-green-50 p-3 rounded-lg">
                          <h4 className="font-medium text-sm mb-1">Suggested Action:</h4>
                          <p className="text-sm text-green-700">{insight.suggestedAction}</p>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">AI Confidence:</span>
                            <Progress value={insight.confidence} className="w-20 h-2" />
                            <span className="text-sm font-medium">{insight.confidence}%</span>
                          </div>
                          <Button size="sm">Take Action</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="demographics" className="mt-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      Visitor Demographics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.visitorDemographics.map((demo) => (
                        <div key={demo.age} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{demo.age} years</span>
                            <div className="flex items-center gap-2">
                              <span>{demo.count.toLocaleString()}</span>
                              <span>({demo.percentage}%)</span>
                            </div>
                          </div>
                          <Progress value={demo.percentage} className="h-3" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-green-600" />
                      Visitor Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Primary Age Group</h4>
                        <p className="text-2xl font-bold text-blue-600">26-35 years</p>
                        <p className="text-sm text-blue-700">34.7% of total visitors</p>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Peak Season</h4>
                        <p className="text-2xl font-bold text-green-600">March - May</p>
                        <p className="text-sm text-green-700">Highest visitor numbers</p>
                      </div>
                      
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Average Stay</h4>
                        <p className="text-2xl font-bold text-purple-600">3.2 days</p>
                        <p className="text-sm text-purple-700">Per visitor</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="quality" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {analyticsData.serviceQuality.map((service) => (
                  <Card key={service.category}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{service.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-2xl font-bold">{service.rating}</span>
                          </div>
                          {getTrendIcon(service.trend)}
                        </div>
                        
                        <div className="text-center">
                          <Progress value={(service.rating / 5) * 100} className="h-3" />
                          <p className="text-xs text-gray-600 mt-1">Quality rating</p>
                        </div>
                        
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Feedback Count</p>
                          <p className="text-lg font-semibold">{service.feedback}</p>
                        </div>
                        
                        <div className="text-center">
                          <Badge variant={service.trend === "up" ? "default" : service.trend === "down" ? "destructive" : "secondary"}>
                            {service.trend === "up" ? "Improving" : service.trend === "down" ? "Needs Attention" : "Stable"}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}