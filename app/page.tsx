"use client"

import { useState } from "react"
import {
  User,
  Bell,
  Clock,
  Users,
  X,
  MapPin,
  DollarSign,
  ChevronRight,
  ChevronLeft,
  Check,
  Crown,
  UserCheck,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FloatingPlusButton } from "@/components/floating-plus-button"
import { BottomNavigation } from "@/components/bottom-navigation"
import Link from "next/link"

interface Hub {
  id: string
  name: string
  type: string
  nextSession: string
  attendance: number
  notifications: number
  icon: string
  members?: number
  instructor?: string
  isCreator: boolean
  isActive: boolean
}

export default function HomePage() {
  const [hubs, setHubs] = useState<Hub[]>([
    {
      id: "1",
      name: "Yoga Class",
      type: "Fitness",
      nextSession: "Sep 10, 5:00 PM",
      attendance: 82,
      notifications: 2,
      icon: "🧘‍♀️",
      members: 24,
      instructor: "Sarah Johnson",
      isCreator: false,
      isActive: true,
    },
    {
      id: "2",
      name: "Football Team",
      type: "Sports",
      nextSession: "Sep 11, 9:00 AM",
      attendance: 91,
      notifications: 0,
      icon: "⚽",
      members: 18,
      instructor: "Mike Chen",
      isCreator: true,
      isActive: true,
    },
  ])

  const [showCreateJoinModal, setShowCreateJoinModal] = useState(false)
  const [showCreateHubForm, setShowCreateHubForm] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedSubCategory, setSelectedSubCategory] = useState("")
  const [showSubCategories, setShowSubCategories] = useState(false)
  const [originalCategoryOrder, setOriginalCategoryOrder] = useState<string[]>([])
  const [createHubData, setCreateHubData] = useState({
    name: "",
    description: "",
    category: "",
    subCategory: "",
    location: "",
    sessionFee: "",
    maxMembers: "",
    schedule: "",
    icon: "🎯",
    isActive: true,
  })
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)

  const categories = [
    {
      id: "fitness",
      name: "Fitness",
      icon: "🏋️‍♂️",
      subCategories: ["Gym Training", "Cardio", "Strength Training", "CrossFit", "Functional Training"],
    },
    {
      id: "sports",
      name: "Sports",
      icon: "⚽",
      subCategories: ["Football", "Basketball", "Tennis", "Volleyball", "Cricket"],
    },
    {
      id: "dance",
      name: "Dance",
      icon: "💃",
      subCategories: ["Hip Hop", "Ballet", "Contemporary", "Salsa", "Bollywood"],
    },
    {
      id: "martial-arts",
      name: "Martial Arts",
      icon: "🥊",
      subCategories: ["Boxing", "Karate", "Taekwondo", "Jiu-Jitsu", "Muay Thai"],
    },
    {
      id: "yoga",
      name: "Yoga & Wellness",
      icon: "🧘‍♀️",
      subCategories: ["Hatha Yoga", "Vinyasa", "Meditation", "Pilates", "Stretching"],
    },
    {
      id: "swimming",
      name: "Swimming",
      icon: "🏊‍♂️",
      subCategories: ["Freestyle", "Competitive Swimming", "Water Aerobics", "Diving", "Synchronized Swimming"],
    },
  ]

  const handleCategorySelect = (category: any) => {
    if (selectedCategory === category.id) {
      setSelectedCategory("")
      setSelectedSubCategory("")
      setShowSubCategories(false)
    } else {
      if (originalCategoryOrder.length === 0) {
        setOriginalCategoryOrder(categories.map((c) => c.id))
      }
      setSelectedCategory(category.id)
      setSelectedSubCategory("")
      setCreateHubData({ ...createHubData, category: category.name, subCategory: "" })
      setShowSubCategories(true)
    }
  }

  const handleSubCategorySelect = (subCategory: string) => {
    setSelectedSubCategory(subCategory)
    setCreateHubData({ ...createHubData, subCategory })
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return selectedCategory !== "" && selectedSubCategory !== ""
      case 2:
        return createHubData.name.trim() !== ""
      case 3:
        return createHubData.icon !== ""
      case 4:
        return true
      default:
        return false
    }
  }

  const nextStep = () => {
    if (currentStep < totalSteps && isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleCreateHub = () => {
    if (!createHubData.name || !createHubData.category) return

    const newHub: Hub = {
      id: Date.now().toString(),
      name: createHubData.name,
      type: createHubData.category,
      nextSession: "TBD",
      attendance: 0,
      notifications: 0,
      icon: createHubData.icon,
      members: 0,
      instructor: "You",
      isCreator: true,
      isActive: createHubData.isActive,
    }

    setHubs([...hubs, newHub])
    setShowCreateHubForm(false)
    setShowCreateJoinModal(false)
    setCurrentStep(1)
    setSelectedCategory("")
    setSelectedSubCategory("")
    setShowSubCategories(false)
    setOriginalCategoryOrder([])
    setCreateHubData({
      name: "",
      description: "",
      category: "",
      subCategory: "",
      location: "",
      sessionFee: "",
      maxMembers: "",
      schedule: "",
      icon: "🎯",
      isActive: true,
    })
  }

  const handleCreateHubClick = () => {
    setShowCreateJoinModal(false)
    setShowCreateHubForm(true)
    setCurrentStep(1)
  }

  const closeCreateHubForm = () => {
    setShowCreateHubForm(false)
    setCurrentStep(1)
    setSelectedCategory("")
    setSelectedSubCategory("")
    setShowSubCategories(false)
    setOriginalCategoryOrder([])
    setCreateHubData({
      name: "",
      description: "",
      category: "",
      subCategory: "",
      location: "",
      sessionFee: "",
      maxMembers: "",
      schedule: "",
      icon: "🎯",
      isActive: true,
    })
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Choose Category</h3>
              <p className="text-sm text-muted-foreground">What type of training hub are you creating?</p>
            </div>

            <div className="space-y-4 overflow-hidden">
              <div className="space-y-3">
                {(() => {
                  let orderedCategories = [...categories]
                  if (selectedCategory) {
                    const selectedCat = categories.find((c) => c.id === selectedCategory)
                    const otherCats = categories.filter((c) => c.id !== selectedCategory)
                    orderedCategories = selectedCat ? [selectedCat, ...otherCats] : categories
                  }

                  return orderedCategories.map((category, index) => (
                    <div key={category.id} className="overflow-hidden">
                      <div
                        className={`transition-all duration-500 ease-in-out ${
                          selectedCategory && selectedCategory !== category.id
                            ? "transform translate-y-0 opacity-50 scale-95"
                            : "transform translate-y-0 opacity-100 scale-100"
                        }`}
                        style={{
                          transitionDelay:
                            selectedCategory && selectedCategory !== category.id ? `${index * 50}ms` : "0ms",
                        }}
                      >
                        <Button
                          variant={selectedCategory === category.id ? "default" : "outline"}
                          className={`w-full h-16 flex items-center justify-start gap-4 p-4 text-left transition-all duration-300 overflow-hidden ${
                            selectedCategory === category.id
                              ? "bg-primary text-primary-foreground shadow-lg"
                              : "hover:bg-muted/50"
                          }`}
                          onClick={() => handleCategorySelect(category)}
                        >
                          <div className="text-2xl flex-shrink-0">{category.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{category.name}</div>
                            <div
                              className={`text-xs truncate ${
                                selectedCategory === category.id
                                  ? "text-primary-foreground/80"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {category.subCategories.length} specializations
                            </div>
                          </div>
                          {selectedCategory === category.id && <Check className="w-5 h-5 flex-shrink-0" />}
                        </Button>
                      </div>

                      {selectedCategory === category.id && showSubCategories && (
                        <div className="mt-4 ml-4 space-y-3 transition-all duration-500 ease-in-out animate-in fade-in-0 slide-in-from-top-2 overflow-hidden">
                          <div className="text-left">
                            <h4 className="font-medium text-base mb-1">Choose Specialization</h4>
                            <p className="text-sm text-muted-foreground">Select your specific area of focus</p>
                          </div>

                          <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto">
                            {category.subCategories.map((subCategory, subIndex) => (
                              <Button
                                key={subCategory}
                                variant={selectedSubCategory === subCategory ? "default" : "outline"}
                                className={`w-full h-12 text-left justify-start transition-all duration-300 ease-out animate-in fade-in-0 slide-in-from-left-2 ${
                                  selectedSubCategory === subCategory
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-muted/50"
                                }`}
                                style={{
                                  animationDelay: `${subIndex * 50}ms`,
                                }}
                                onClick={() => handleSubCategorySelect(subCategory)}
                              >
                                <span className="flex-1 truncate">{subCategory}</span>
                                {selectedSubCategory === subCategory && (
                                  <Check className="w-4 h-4 ml-2 flex-shrink-0" />
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                })()}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Hub Details</h3>
              <p className="text-sm text-muted-foreground">Give your hub a name and description</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hubName">Hub Name *</Label>
                <Input
                  id="hubName"
                  placeholder="e.g., Morning Yoga Class"
                  value={createHubData.name}
                  onChange={(e) => setCreateHubData({ ...createHubData, name: e.target.value })}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of your training hub..."
                  value={createHubData.description}
                  onChange={(e) => setCreateHubData({ ...createHubData, description: e.target.value })}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border border-border/30">
                <h4 className="font-medium mb-2">Selected Category</h4>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{categories.find((c) => c.id === selectedCategory)?.icon}</div>
                  <div>
                    <div className="font-medium">{createHubData.category}</div>
                    <div className="text-sm text-muted-foreground">{createHubData.subCategory}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Choose Your Icon</h3>
              <p className="text-sm text-muted-foreground">Pick an icon that represents your hub</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Hub Icon</Label>
                <div className="grid grid-cols-5 gap-3">
                  {["🎯", "🧘‍♀️", "⚽", "🏀", "🏊‍♂️", "🚴‍♂️", "🥊", "💃", "🏃‍♂️", "🏋️‍♂️"].map((icon) => (
                    <Button
                      key={icon}
                      variant={createHubData.icon === icon ? "default" : "outline"}
                      size="lg"
                      className="h-16 w-full text-2xl relative"
                      onClick={() => setCreateHubData({ ...createHubData, icon })}
                    >
                      {icon}
                      {createHubData.icon === icon && (
                        <Check className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground rounded-full p-0.5" />
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Final Details</h3>
              <p className="text-sm text-muted-foreground">Set location, pricing and capacity</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-4 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="location"
                    placeholder="e.g., Central Park, NYC"
                    value={createHubData.location}
                    onChange={(e) => setCreateHubData({ ...createHubData, location: e.target.value })}
                    className="pl-10 h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionFee">Session Fee (Optional)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-4 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="sessionFee"
                    placeholder="e.g., 25"
                    value={createHubData.sessionFee}
                    onChange={(e) => setCreateHubData({ ...createHubData, sessionFee: e.target.value })}
                    className="pl-10 h-12"
                    type="number"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxMembers">Maximum Members</Label>
                <Input
                  id="maxMembers"
                  placeholder="e.g., 20"
                  value={createHubData.maxMembers}
                  onChange={(e) => setCreateHubData({ ...createHubData, maxMembers: e.target.value })}
                  type="number"
                  className="h-12"
                />
              </div>

              <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border/30">
                <h4 className="font-medium mb-3">Hub Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-medium">{createHubData.name || "Not set"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium">{createHubData.category || "Not set"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialization:</span>
                    <span className="font-medium">{createHubData.subCategory || "Not set"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Icon:</span>
                    <span className="text-lg">{createHubData.icon}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-6 py-8 text-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 mb-6 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border border-primary/10">
        <div className="text-3xl sm:text-4xl">🎯</div>
      </div>
      <h2 className="text-lg sm:text-xl font-semibold mb-3 text-balance max-w-sm">
        You haven't joined or created any hubs yet
      </h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-8 text-pretty max-w-xs">
        Get started by creating your own training hub or joining an existing one
      </p>
    </div>
  )

  const renderHubCard = (hub: Hub, index: number) => {
    const progressColors = [
      "bg-gradient-to-r from-blue-500 to-blue-600",
      "bg-gradient-to-r from-purple-500 to-purple-600",
      "bg-gradient-to-r from-orange-500 to-orange-600",
      "bg-gradient-to-r from-green-500 to-green-600",
      "bg-gradient-to-r from-pink-500 to-pink-600",
    ]
    const progressColor = progressColors[index % progressColors.length]

    return (
      <Card
        key={hub.id}
        className="transition-all duration-200 hover:shadow-lg hover:shadow-primary/5 border-border/50 hover:border-primary/20 bg-gradient-to-br from-card to-card/50"
      >
        <CardContent className="p-0">
          <div className="flex items-start justify-between p-4 pb-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-2xl border border-primary/10">
                {hub.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-base truncate">{hub.name}</h3>
                  {hub.isCreator ? (
                    <Crown className="w-4 h-4 text-amber-500" />
                  ) : (
                    <UserCheck className="w-4 h-4 text-green-500" />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="text-xs px-2 py-0.5">
                    {hub.type}
                  </Badge>
                  {hub.members && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="w-3 h-3" />
                      <span>{hub.members}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700 border-green-200 text-xs px-2 py-1 font-medium"
              >
                Active
              </Badge>
            </div>
          </div>

          <div className="px-4 pb-4 space-y-3">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 border border-border/30">
              <Clock className="w-4 h-4 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">Next Session</p>
                <p className="text-xs text-muted-foreground">{hub.nextSession}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">Attendance Rate</span>
                <span className="text-sm font-semibold text-primary">{hub.attendance}%</span>
              </div>
              <div className="relative h-2 bg-muted/50 rounded-full overflow-hidden">
                <div
                  className={`h-full ${progressColor} transition-all duration-300`}
                  style={{ width: `${hub.attendance}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const HubsList = () => {
    const createdHubs = hubs.filter((hub) => hub.isCreator)
    const joinedHubs = hubs.filter((hub) => !hub.isCreator)

    return (
      <div className="px-4 py-6 pb-24 space-y-6">
        {createdHubs.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-semibold">Hubs I Created</h2>
              <Badge variant="secondary" className="text-xs">
                {createdHubs.length}
              </Badge>
            </div>
            <div className="space-y-4">{createdHubs.map((hub, index) => renderHubCard(hub, index))}</div>
          </div>
        )}

        {joinedHubs.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-green-500" />
              <h2 className="text-lg font-semibold">Hubs I Joined</h2>
              <Badge variant="secondary" className="text-xs">
                {joinedHubs.length}
              </Badge>
            </div>
            <div className="space-y-4">
              {joinedHubs.map((hub, index) => renderHubCard(hub, index + createdHubs.length))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <div className="flex-1">
            <h1 className="text-xl font-bold">Hello, Alex! 👋</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="relative p-2">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center bg-destructive text-destructive-foreground">
                3
              </Badge>
            </Button>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="p-1 flex items-center gap-1"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <Avatar className="w-8 h-8 border-2 border-primary/10">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback className="bg-primary/10">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </Button>

              {showProfileDropdown && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    <Link
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                    <button
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left text-destructive"
                      onClick={() => {
                        setShowProfileDropdown(false)
                        console.log("Logout clicked")
                      }}
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto">{hubs.length === 0 ? <EmptyState /> : <HubsList />}</main>

      {showCreateHubForm && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
          <Card className="w-full max-w-md mx-0 sm:mx-4 rounded-t-3xl sm:rounded-xl min-h-[85vh] sm:min-h-0 flex flex-col">
            <CardHeader className="pb-4 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">Create New Hub</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Step {currentStep} of {totalSteps}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={closeCreateHubForm} className="p-1 h-8 w-8">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="mt-4">
                <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col pb-6">
              <div className="flex-1 overflow-y-auto max-h-[60vh] pr-2 -mr-2">{renderStepContent()}</div>

              <div className="flex gap-3 pt-6 mt-6 flex-shrink-0 border-t border-border/30">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={prevStep} className="flex-1 h-12 bg-transparent">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                )}

                {currentStep < totalSteps ? (
                  <Button
                    onClick={nextStep}
                    disabled={!isStepValid(currentStep)}
                    className={`h-12 ${currentStep === 1 ? "flex-1" : "flex-1"}`}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleCreateHub}
                    disabled={!createHubData.name || !createHubData.category}
                    className="flex-1 h-12"
                  >
                    Create Hub
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <FloatingPlusButton
        hasHubs={hubs.length > 0}
        onCreateHub={handleCreateHubClick}
        onJoinHub={() => {
          /* TODO: Implement join hub */
        }}
        onAddRoutine={() => {
          /* TODO: Implement add routine */
        }}
        onAddTask={() => {
          /* TODO: Implement add task */
        }}
      />

      <BottomNavigation hasHubs={hubs.length > 0} />
    </div>
  )
}
