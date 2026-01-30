"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  User, 
  Calendar, 
  DollarSign, 
  MapPin, 
  Heart, 
  Star,
  Users,
  Accessibility,
  Clock,
  Target,
  CheckCircle2
} from "lucide-react";

interface UserPreferences {
  profile: {
    type: string;
    groupSize: number;
    ageRange: string;
    accessibility: string[];
  };
  interests: string[];
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  time: {
    duration: number;
    startDate: string;
    endDate: string;
    flexibility: number;
  };
  constraints: {
    mustVisit: string[];
    avoid: string[];
    specialRequirements: string;
  };
}

export default function UserPreferenceEngine() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    profile: {
      type: "",
      groupSize: 1,
      ageRange: "",
      accessibility: []
    },
    interests: [],
    budget: {
      min: 1000,
      max: 10000,
      currency: "INR"
    },
    time: {
      duration: 3,
      startDate: "",
      endDate: "",
      flexibility: 50
    },
    constraints: {
      mustVisit: [],
      avoid: [],
      specialRequirements: ""
    }
  });

  const [activeTab, setActiveTab] = useState("profile");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const profileTypes = [
    { id: "solo", label: "Solo Traveler", icon: <User className="h-4 w-4" /> },
    { id: "family", label: "Family", icon: <Users className="h-4 w-4" /> },
    { id: "couple", label: "Couple", icon: <Heart className="h-4 w-4" /> },
    { id: "group", label: "Group", icon: <Users className="h-4 w-4" /> },
    { id: "senior", label: "Senior Citizen", icon: <Star className="h-4 w-4" /> },
    { id: "foreign", label: "Foreign Tourist", icon: <MapPin className="h-4 w-4" /> }
  ];

  const interestOptions = [
    "Nature & Wildlife", "Adventure Sports", "Spiritual Sites", "Heritage & Culture",
    "Tribal Villages", "Waterfalls", "Trekking & Hiking", "Photography",
    "Local Cuisine", "Handicrafts", "Festivals", "Eco-Tourism",
    "Meditation & Yoga", "Wildlife Safari", "Cave Exploration", "Rural Tourism"
  ];

  const accessibilityOptions = [
    "Wheelchair Access", "Elder Friendly", "Child Friendly", "Medical Facilities",
    "Easy Terrain", "Short Walks", "Transportation Access"
  ];

  const handleInterestToggle = (interest: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleAccessibilityToggle = (accessibility: string) => {
    setPreferences(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        accessibility: prev.profile.accessibility.includes(accessibility)
          ? prev.profile.accessibility.filter(a => a !== accessibility)
          : [...prev.profile.accessibility, accessibility]
      }
    }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Here you would typically send the preferences to your AI backend
    console.log("User preferences:", preferences);
  };

  const getProgress = () => {
    let progress = 0;
    if (preferences.profile.type) progress += 20;
    if (preferences.interests.length > 0) progress += 20;
    if (preferences.budget.max > preferences.budget.min) progress += 20;
    if (preferences.time.duration > 0) progress += 20;
    if (preferences.constraints.specialRequirements || preferences.constraints.mustVisit.length > 0) progress += 20;
    return progress;
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader className="text-center">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <CardTitle className="text-2xl">Preferences Saved Successfully!</CardTitle>
            <CardDescription>
              Your AI-powered personalized itinerary is being generated based on your preferences.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Your Profile</h4>
                <div className="space-y-2 text-sm">
                  <p><strong>Type:</strong> {preferences.profile.type}</p>
                  <p><strong>Group Size:</strong> {preferences.profile.groupSize} people</p>
                  <p><strong>Age Range:</strong> {preferences.profile.ageRange}</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Selected Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {preferences.interests.map((interest, index) => (
                    <Badge key={index} variant="secondary">{interest}</Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                Edit Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Tell Us About Your Travel Preferences</h1>
        <p className="text-gray-600 mb-4">
          Our AI will create a personalized itinerary based on your interests, budget, and requirements.
        </p>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${getProgress()}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">Profile completion: {getProgress()}%</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="interests">Interests</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="time">Time</TabsTrigger>
          <TabsTrigger value="constraints">Constraints</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Traveler Profile
              </CardTitle>
              <CardDescription>
                Tell us about yourself and your travel group
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium">Traveler Type</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {profileTypes.map((type) => (
                    <Button
                      key={type.id}
                      variant={preferences.profile.type === type.id ? "default" : "outline"}
                      className="h-auto p-4 flex flex-col items-center gap-2"
                      onClick={() => setPreferences(prev => ({
                        ...prev,
                        profile: { ...prev.profile, type: type.id }
                      }))}
                    >
                      {type.icon}
                      <span className="text-sm">{type.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="groupSize">Group Size</Label>
                  <div className="mt-2">
                    <Slider
                      value={[preferences.profile.groupSize]}
                      onValueChange={(value) => setPreferences(prev => ({
                        ...prev,
                        profile: { ...prev.profile, groupSize: value[0] }
                      }))}
                      max={20}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <span>1</span>
                      <span className="font-medium">{preferences.profile.groupSize} people</span>
                      <span>20+</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="ageRange">Age Range</Label>
                  <select
                    id="ageRange"
                    value={preferences.profile.ageRange}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      profile: { ...prev.profile, ageRange: e.target.value }
                    }))}
                    className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select age range</option>
                    <option value="18-25">18-25 years</option>
                    <option value="26-35">26-35 years</option>
                    <option value="36-45">36-45 years</option>
                    <option value="46-55">46-55 years</option>
                    <option value="56-65">56-65 years</option>
                    <option value="65+">65+ years</option>
                  </select>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Accessibility Requirements</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {accessibilityOptions.map((option) => (
                    <Badge
                      key={option}
                      variant={preferences.profile.accessibility.includes(option) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => handleAccessibilityToggle(option)}
                    >
                      {option}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interests" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-600" />
                Your Interests
              </CardTitle>
              <CardDescription>
                Select activities and experiences that interest you most
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map((interest) => (
                  <Badge
                    key={interest}
                    variant={preferences.interests.includes(interest) ? "default" : "outline"}
                    className="cursor-pointer p-3 text-center h-auto"
                    onClick={() => handleInterestToggle(interest)}
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Selected: {preferences.interests.length} interests
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budget" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Budget Range
              </CardTitle>
              <CardDescription>
                Set your budget range for the trip
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Budget Range (INR)</Label>
                <div className="mt-4 space-y-4">
                  <div>
                    <Label className="text-sm">Minimum: ₹{preferences.budget.min.toLocaleString()}</Label>
                    <Slider
                      value={[preferences.budget.min]}
                      onValueChange={(value) => setPreferences(prev => ({
                        ...prev,
                        budget: { ...prev.budget, min: value[0] }
                      }))}
                      max={50000}
                      min={500}
                      step={500}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Maximum: ₹{preferences.budget.max.toLocaleString()}</Label>
                    <Slider
                      value={[preferences.budget.max]}
                      onValueChange={(value) => setPreferences(prev => ({
                        ...prev,
                        budget: { ...prev.budget, max: value[0] }
                      }))}
                      max={100000}
                      min={1000}
                      step={1000}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Budget Range:</strong> ₹{preferences.budget.min.toLocaleString()} - ₹{preferences.budget.max.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="time" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-600" />
                Time & Duration
              </CardTitle>
              <CardDescription>
                When and how long do you plan to visit?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Trip Duration</Label>
                <div className="mt-2">
                  <Slider
                    value={[preferences.time.duration]}
                    onValueChange={(value) => setPreferences(prev => ({
                      ...prev,
                      time: { ...prev.time, duration: value[0] }
                    }))}
                    max={14}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>1 day</span>
                    <span className="font-medium">{preferences.time.duration} days</span>
                    <span>14 days</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={preferences.time.startDate}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      time: { ...prev.time, startDate: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={preferences.time.endDate}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      time: { ...prev.time, endDate: e.target.value }
                    }))}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label>Schedule Flexibility</Label>
                <div className="mt-2">
                  <Slider
                    value={[preferences.time.flexibility]}
                    onValueChange={(value) => setPreferences(prev => ({
                      ...prev,
                      time: { ...prev.time, flexibility: value[0] }
                    }))}
                    max={100}
                    min={0}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>Strict</span>
                    <span className="font-medium">{preferences.time.flexibility}% flexible</span>
                    <span>Very Flexible</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="constraints" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-600" />
                Special Requirements & Constraints
              </CardTitle>
              <CardDescription>
                Any specific requirements or constraints for your trip
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="specialRequirements">Special Requirements</Label>
                <Textarea
                  id="specialRequirements"
                  placeholder="Any dietary restrictions, medical conditions, or special needs..."
                  value={preferences.constraints.specialRequirements}
                  onChange={(e) => setPreferences(prev => ({
                    ...prev,
                    constraints: { ...prev.constraints, specialRequirements: e.target.value }
                  }))}
                  className="mt-2"
                  rows={3}
                />
              </div>

              <div>
                <Label>Must-Visit Places (Optional)</Label>
                <Input
                  placeholder="Enter places separated by commas..."
                  className="mt-2"
                  onChange={(e) => setPreferences(prev => ({
                    ...prev,
                    constraints: { 
                      ...prev.constraints, 
                      mustVisit: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                    }
                  }))}
                />
              </div>

              <div>
                <Label>Places to Avoid (Optional)</Label>
                <Input
                  placeholder="Enter places to avoid separated by commas..."
                  className="mt-2"
                  onChange={(e) => setPreferences(prev => ({
                    ...prev,
                    constraints: { 
                      ...prev.constraints, 
                      avoid: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                    }
                  }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            const tabs = ["profile", "interests", "budget", "time", "constraints"];
            const currentIndex = tabs.indexOf(activeTab);
            if (currentIndex > 0) {
              setActiveTab(tabs[currentIndex - 1]);
            }
          }}
          disabled={activeTab === "profile"}
        >
          Previous
        </Button>
        
        <div className="flex gap-2">
          <Button
            onClick={() => {
              const tabs = ["profile", "interests", "budget", "time", "constraints"];
              const currentIndex = tabs.indexOf(activeTab);
              if (currentIndex < tabs.length - 1) {
                setActiveTab(tabs[currentIndex + 1]);
              }
            }}
            disabled={activeTab === "constraints"}
          >
            Next
          </Button>
          
          {activeTab === "constraints" && (
            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
              Generate My Itinerary
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}