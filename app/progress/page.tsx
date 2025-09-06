"use client"

import { useState } from "react"
import { ChevronLeft, Trophy, Target, TrendingUp, Flame, Award, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { FloatingPlusButton } from "@/components/floating-plus-button"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function ProgressPage() {
  const [hasHubs] = useState(true) // Assuming user has hubs when accessing progress page

  const goals = [
    { id: 1, title: "Complete 12 lessons", current: 8, total: 12, type: "lessons" },
    { id: 2, title: "Attend 20 sessions", current: 16, total: 20, type: "attendance" },
  ]

  const hubProgress = [
    { id: 1, name: "Yoga Hub", progress: 70, color: "bg-gradient-to-r from-purple-500 to-pink-500" },
    { id: 2, name: "Football Hub", progress: 90, color: "bg-gradient-to-r from-green-500 to-blue-500" },
  ]

  const streakData = {
    current: 7,
    best: 12,
    daysFollowed: 20,
    totalDays: 25,
  }

  const handleCreateHub = () => {
    console.log("Create hub from progress page")
  }

  const handleJoinHub = () => {
    console.log("Join hub from progress page")
  }

  const handleAddRoutine = () => {
    console.log("Add routine from progress page")
  }

  const handleAddTask = () => {
    console.log("Add task from progress page")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 pb-20">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-card/95 to-card/90 backdrop-blur-md border-b border-border/50 shadow-sm">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <Link href="/">
            <Button variant="ghost" size="sm" className="hover:bg-primary/10">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Progress Overview
            </h1>
            <p className="text-xs text-muted-foreground">Track your journey</p>
          </div>
          <div className="w-9" />
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-6">
        <Card className="bg-gradient-to-br from-card to-card/80 border-primary/20 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary to-primary/70 rounded-lg">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-lg font-bold">Current Goals</span>
                <p className="text-sm text-muted-foreground font-normal">Stay on track</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="p-4 bg-gradient-to-r from-muted/30 to-muted/10 rounded-xl border border-border/50"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-foreground">{goal.title}</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {goal.current}/{goal.total}
                  </Badge>
                </div>
                <Progress value={(goal.current / goal.total) * 100} className="h-3 bg-muted/50" />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-muted-foreground">
                    {Math.round((goal.current / goal.total) * 100)}% complete
                  </span>
                  <span className="text-xs font-medium text-primary">{goal.total - goal.current} remaining</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-800 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Streak & Adherence</span>
                <p className="text-sm text-muted-foreground font-normal">Keep the fire burning</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <div className="text-3xl font-bold text-primary mb-1">
                  {streakData.daysFollowed}/{streakData.totalDays}
                </div>
                <p className="text-sm text-muted-foreground">Days Followed</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-xl border border-green-500/20">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                  {Math.round((streakData.daysFollowed / streakData.totalDays) * 100)}%
                </div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-200 dark:border-orange-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">Current Streak</span>
                <Badge variant="outline" className="bg-orange-500/10 text-orange-600 border-orange-500/30">
                  {streakData.current} days
                </Badge>
              </div>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${
                      i < Math.min(streakData.current, 7)
                        ? "bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg"
                        : "bg-muted border-2 border-muted-foreground/20"
                    } flex items-center justify-center text-sm font-bold transition-all duration-300`}
                  >
                    <Flame className="w-4 h-4" />
                  </div>
                ))}
              </div>
              {streakData.current > 7 && (
                <div className="text-center mt-3">
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    +{streakData.current - 7} more days!
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card/80 border-primary/20 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Hub Progress</span>
                <p className="text-sm text-muted-foreground font-normal">Lesson completion</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {hubProgress.map((hub) => (
              <div
                key={hub.id}
                className="p-4 bg-gradient-to-r from-muted/30 to-muted/10 rounded-xl border border-border/50"
              >
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${hub.color}`} />
                    <span className="font-semibold">{hub.name}</span>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {hub.progress}%
                  </Badge>
                </div>
                <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full transition-all duration-700 ease-out ${hub.color} shadow-sm`}
                    style={{ width: `${hub.progress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-muted-foreground">
                    {hub.progress >= 80 ? "Excellent progress!" : "Keep going!"}
                  </span>
                  {hub.progress >= 80 && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-yellow-200 dark:border-yellow-800 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Overall Attendance</span>
                <p className="text-sm text-muted-foreground font-normal">Your commitment level</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-6">
              <div className="relative w-36 h-36 mx-auto">
                <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-muted/30 stroke-current"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="stroke-current"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeDasharray="85, 100"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-primary">85%</span>
                  <Award className="w-6 h-6 text-yellow-500 mt-1" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  <p className="text-primary font-bold text-lg">Outstanding!</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  You're crushing your training goals with excellent consistency
                </p>
                <div className="flex justify-center gap-1 mt-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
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
