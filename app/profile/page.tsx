"use client"

import { ArrowLeft, User, Mail, Phone, MapPin, Edit } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { FloatingPlusButton } from "@/components/floating-plus-button"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function ProfilePage() {
  const hasHubs = true // This should come from your app state

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <Link href="/">
            <Button variant="ghost" size="sm" className="p-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Profile</h1>
          <Button variant="ghost" size="sm" className="p-2">
            <Edit className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 pb-24 space-y-6">
        {/* Profile Header */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="w-24 h-24 border-4 border-primary/10">
                <AvatarImage src="/placeholder.svg?height=96&width=96" />
                <AvatarFallback className="bg-primary/10 text-2xl">
                  <User className="w-8 h-8" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold">Alex Johnson</h2>
                <p className="text-muted-foreground">Fitness Enthusiast</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary">Member since 2024</Badge>
                <Badge variant="outline">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-muted-foreground">alex.johnson@email.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Phone</p>
                <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Location</p>
                <p className="text-sm text-muted-foreground">New York, NY</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Training Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">12</p>
                <p className="text-xs text-muted-foreground">Hubs Joined</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">89%</p>
                <p className="text-xs text-muted-foreground">Attendance</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">45</p>
                <p className="text-xs text-muted-foreground">Days Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <FloatingPlusButton
        hasHubs={hasHubs}
        onCreateHub={() => {}}
        onJoinHub={() => {}}
        onAddRoutine={() => {}}
        onAddTask={() => {}}
      />

      <BottomNavigation hasHubs={hasHubs} />
    </div>
  )
}
