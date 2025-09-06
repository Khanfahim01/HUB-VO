"use client"

import { useState } from "react"
import { ChevronLeft, Search, Filter, Users, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { FloatingPlusButton } from "@/components/floating-plus-button"
import { BottomNavigation } from "@/components/bottom-navigation"

interface Hub {
  id: string
  name: string
  description: string
  category: string
  nextSession: string
  members: number
  location: string
  icon: string
}

export default function DiscoveryPage() {
  const [hasHubs] = useState(true) // Discovery page accessible regardless of hub status

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = [
    { id: "all", name: "All", icon: "🎯" },
    { id: "sports", name: "Sports", icon: "⚽" },
    { id: "fitness", name: "Fitness", icon: "💪" },
    { id: "music", name: "Music", icon: "🎤" },
    { id: "academics", name: "Academics", icon: "📚" },
    { id: "arts", name: "Arts", icon: "🎨" },
  ]

  const hubs: Hub[] = [
    {
      id: "1",
      name: "Morning Yoga Flow",
      description: "Start your day with energizing yoga sessions",
      category: "fitness",
      nextSession: "Sep 10, 6:00 AM",
      members: 125,
      location: "Downtown Studio",
      icon: "🧘‍♀️",
    },
    {
      id: "2",
      name: "Football Training Academy",
      description: "Professional football training for all skill levels",
      category: "sports",
      nextSession: "Sep 12, 7:00 PM",
      members: 80,
      location: "City Sports Complex",
      icon: "⚽",
    },
    {
      id: "3",
      name: "Guitar Masterclass",
      description: "Learn guitar from beginner to advanced techniques",
      category: "music",
      nextSession: "Sep 11, 5:00 PM",
      members: 45,
      location: "Music Academy",
      icon: "🎸",
    },
    {
      id: "4",
      name: "HIIT Bootcamp",
      description: "High-intensity interval training for maximum results",
      category: "fitness",
      nextSession: "Sep 13, 6:30 PM",
      members: 92,
      location: "Fitness Center",
      icon: "🔥",
    },
  ]

  const filteredHubs = hubs.filter((hub) => {
    const matchesSearch =
      hub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hub.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || hub.category === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const handleCreateHub = () => {
    // TODO: Implement create hub functionality
    console.log("Create hub from discovery page")
  }

  const handleJoinHub = () => {
    // TODO: Implement join hub functionality
    console.log("Join hub from discovery page")
  }

  const handleAddRoutine = () => {
    // TODO: Implement add routine functionality
    console.log("Add routine from discovery page")
  }

  const handleAddTask = () => {
    // TODO: Implement add task functionality
    console.log("Add task from discovery page")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Discover Hubs</h1>
          <Button variant="ghost" size="sm">
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search hubs by name, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-12"
          />
          <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 transform -translate-y-1/2">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? "default" : "outline"}
              size="sm"
              className="flex items-center gap-2 whitespace-nowrap"
              onClick={() => setSelectedCategory(category.name)}
            >
              <span>{category.icon}</span>
              {category.name}
            </Button>
          ))}
        </div>

        {/* Hub Cards */}
        <div className="space-y-4">
          {filteredHubs.map((hub) => (
            <Card key={hub.id} className="transition-all hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="text-2xl">{hub.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-balance">{hub.name}</h3>
                      <p className="text-sm text-muted-foreground text-pretty mb-2">{hub.description}</p>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>Next: {hub.nextSession}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Users className="w-3 h-3" />
                          <span>{hub.members} members</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{hub.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button size="sm" className="ml-2">
                    Join
                  </Button>
                </div>

                <Badge variant="secondary" className="text-xs">
                  {categories.find((cat) => cat.id === hub.category)?.name || hub.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredHubs.length === 0 && (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-semibold mb-2">No hubs found</h3>
            <p className="text-muted-foreground text-sm">Try adjusting your search or category filter</p>
          </div>
        )}
      </div>

      <FloatingPlusButton
        hasHubs={hasHubs}
        onCreateHub={handleCreateHub}
        onJoinHub={handleJoinHub}
        onAddRoutine={handleAddRoutine}
        onAddTask={handleAddTask}
      />

      <BottomNavigation hasHubs={hasHubs} />
    </div>
  )
}
