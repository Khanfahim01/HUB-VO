"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, Plus, Calendar, Trash2, CalendarDays, Repeat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { FloatingPlusButton } from "@/components/floating-plus-button"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function CalendarPage() {
  const [hasHubs] = useState(true) // Assuming user has hubs when accessing calendar page

  const [selectedDate, setSelectedDate] = useState(10)
  const [selectedRoutineDate, setSelectedRoutineDate] = useState(10)
  const [currentMonth] = useState("September 2025")
  const [isAddBlockOpen, setIsAddBlockOpen] = useState(false)
  const [routineBlocks, setRoutineBlocks] = useState([
    { id: 1, time: "6:00 AM", activity: "Wake Up", type: "personal" },
    { id: 2, time: "8:00 AM", activity: "Breakfast", type: "personal" },
    { id: 3, time: "5:00 PM", activity: "Yoga Class", type: "fixed", hub: "Yoga Class" },
    { id: 4, time: "6:30 PM", activity: "Gym Workout", type: "flexible" },
  ])
  const [newBlock, setNewBlock] = useState({
    time: "",
    activity: "",
    type: "personal",
    applyTo: "single", // single, all-month, specific-week, custom-days, calendar-picker
    selectedWeek: "1",
    selectedDays: [] as number[],
    calendarSelectedDates: [] as number[], // Added calendar selected dates array
  })

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1)
  const sessionsData = [
    { id: 1, day: 10, hub: "Yoga Class", time: "5:00 PM", type: "session" },
    { id: 2, day: 11, hub: "Football Team", time: "9:00 AM", type: "session" },
    { id: 3, day: 12, hub: "Personal", time: "6:30 PM", type: "todo", title: "Gym Workout" },
  ]

  const selectedDayEvents = sessionsData.filter((session) => session.day === selectedDate)

  const handleAddBlock = () => {
    if (newBlock.time && newBlock.activity) {
      const newId = Math.max(...routineBlocks.map((b) => b.id)) + 1

      const blocksToAdd = []

      if (newBlock.applyTo === "single") {
        blocksToAdd.push({ ...newBlock, id: newId, day: selectedRoutineDate })
      } else if (newBlock.applyTo === "all-month") {
        for (let day = 1; day <= 30; day++) {
          blocksToAdd.push({ ...newBlock, id: newId + day - 1, day })
        }
      } else if (newBlock.applyTo === "specific-week") {
        const weekStart = (Number.parseInt(newBlock.selectedWeek) - 1) * 7 + 1
        const weekEnd = Math.min(weekStart + 6, 30)
        for (let day = weekStart; day <= weekEnd; day++) {
          blocksToAdd.push({ ...newBlock, id: newId + day - weekStart, day })
        }
      } else if (newBlock.applyTo === "custom-days") {
        newBlock.selectedDays.forEach((day, index) => {
          blocksToAdd.push({ ...newBlock, id: newId + index, day })
        })
      } else if (newBlock.applyTo === "calendar-picker") {
        newBlock.calendarSelectedDates.forEach((day, index) => {
          blocksToAdd.push({ ...newBlock, id: newId + index, day })
        })
      }

      setRoutineBlocks([...routineBlocks, ...blocksToAdd])
      setNewBlock({
        time: "",
        activity: "",
        type: "personal",
        applyTo: "single",
        selectedWeek: "1",
        selectedDays: [],
        calendarSelectedDates: [], // Reset calendar selected dates
      })
      setIsAddBlockOpen(false)
    }
  }

  const handleDayToggle = (day: number) => {
    setNewBlock((prev) => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(day)
        ? prev.selectedDays.filter((d) => d !== day)
        : [...prev.selectedDays, day].sort((a, b) => a - b),
    }))
  }

  const handleCalendarDateToggle = (day: number) => {
    setNewBlock((prev) => ({
      ...prev,
      calendarSelectedDates: prev.calendarSelectedDates.includes(day)
        ? prev.calendarSelectedDates.filter((d) => d !== day)
        : [...prev.calendarSelectedDates, day].sort((a, b) => a - b),
    }))
  }

  const handleDeleteBlock = (id: number) => {
    setRoutineBlocks(routineBlocks.filter((block) => block.id !== id))
  }

  const handleCreateHub = () => {
    console.log("Create hub from calendar page")
  }

  const handleJoinHub = () => {
    console.log("Join hub from calendar page")
  }

  const handleAddRoutine = () => {
    setIsAddBlockOpen(true)
  }

  const handleAddTask = () => {
    console.log("Add task from calendar page")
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
            <h1 className="text-lg font-semibold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
              Calendar & Routine
            </h1>
            <p className="text-xs text-muted-foreground">Manage your schedule</p>
          </div>
          <div className="w-9" />
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-6">
        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl">
            <TabsTrigger
              value="calendar"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Calendar
            </TabsTrigger>
            <TabsTrigger
              value="routine"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Clock className="w-4 h-4 mr-2" />
              Routine
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  {currentMonth}
                </h2>
                <p className="text-sm text-muted-foreground">Tap a date to view events</p>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-primary/10">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-primary/10">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
              <CardContent className="p-6">
                <div className="grid grid-cols-7 gap-2 mb-6">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="text-center text-sm font-semibold text-muted-foreground p-2">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((day) => {
                    const hasSession = sessionsData.some((session) => session.day === day)
                    const isSelected = day === selectedDate

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(day)}
                        className={`
                          relative p-3 text-sm rounded-xl transition-all duration-200 font-medium
                          ${
                            isSelected
                              ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg scale-105"
                              : "hover:bg-muted/80 hover:scale-105"
                          }
                        `}
                      >
                        {day}
                        {hasSession && (
                          <div
                            className={`
                            absolute bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full
                            ${isSelected ? "bg-primary-foreground" : "bg-gradient-to-r from-primary to-primary/80"}
                          `}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center"></div>
                  September {selectedDate}, 2025
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedDayEvents.length > 0 ? (
                  selectedDayEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-muted/30 to-muted/20 border border-border/50 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                          <Clock className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-primary">{event.time}</span>
                          <p className="text-xs text-muted-foreground">Session time</p>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{event.type === "session" ? event.hub : event.title}</p>
                        {event.type === "session" && (
                          <Badge
                            variant="secondary"
                            className="text-xs mt-1 bg-gradient-to-r from-primary/10 to-primary/5"
                          >
                            Training Session
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-muted/30 to-muted/20 flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">No events scheduled for this day</p>
                    <p className="text-xs text-muted-foreground mt-1">Your day is free!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="routine" className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-primary/10"
                  onClick={() => setSelectedRoutineDate(Math.max(1, selectedRoutineDate - 1))}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <div className="flex gap-1">
                  {[selectedRoutineDate - 1, selectedRoutineDate, selectedRoutineDate + 1]
                    .filter((day) => day >= 1 && day <= 30)
                    .map((day) => (
                      <Button
                        key={day}
                        variant={day === selectedRoutineDate ? "default" : "ghost"}
                        size="sm"
                        className={`h-10 w-10 p-0 ${
                          day === selectedRoutineDate
                            ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg"
                            : "hover:bg-primary/10"
                        }`}
                        onClick={() => setSelectedRoutineDate(day)}
                      >
                        {day}
                      </Button>
                    ))}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-primary/10"
                  onClick={() => setSelectedRoutineDate(Math.min(30, selectedRoutineDate + 1))}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <Dialog open={isAddBlockOpen} onOpenChange={setIsAddBlockOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Block
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Repeat className="w-5 h-5" />
                      Add Routine Block
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="time">Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={newBlock.time}
                        onChange={(e) => setNewBlock({ ...newBlock, time: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="activity">Activity</Label>
                      <Input
                        id="activity"
                        placeholder="Enter activity name"
                        value={newBlock.activity}
                        onChange={(e) => setNewBlock({ ...newBlock, activity: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Type</Label>
                      <Select
                        value={newBlock.type}
                        onValueChange={(value) => setNewBlock({ ...newBlock, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal">Personal</SelectItem>
                          <SelectItem value="fixed">Fixed</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" />
                        Apply To
                      </Label>
                      <Select
                        value={newBlock.applyTo}
                        onValueChange={(value) => setNewBlock({ ...newBlock, applyTo: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Current Day Only</SelectItem>
                          <SelectItem value="all-month">All Days This Month</SelectItem>
                          <SelectItem value="specific-week">Specific Week</SelectItem>
                          <SelectItem value="custom-days">Custom Days</SelectItem>
                          <SelectItem value="calendar-picker">Select from Calendar</SelectItem>
                        </SelectContent>
                      </Select>

                      {newBlock.applyTo === "specific-week" && (
                        <div className="space-y-2">
                          <Label>Select Week</Label>
                          <Select
                            value={newBlock.selectedWeek}
                            onValueChange={(value) => setNewBlock({ ...newBlock, selectedWeek: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">Week 1 (Days 1-7)</SelectItem>
                              <SelectItem value="2">Week 2 (Days 8-14)</SelectItem>
                              <SelectItem value="3">Week 3 (Days 15-21)</SelectItem>
                              <SelectItem value="4">Week 4 (Days 22-28)</SelectItem>
                              <SelectItem value="5">Week 5 (Days 29-30)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      {newBlock.applyTo === "custom-days" && (
                        <div className="space-y-3">
                          <Label>Select Days</Label>
                          <div className="grid grid-cols-7 gap-2 max-h-32 overflow-y-auto">
                            {calendarDays.map((day) => (
                              <div key={day} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`day-${day}`}
                                  checked={newBlock.selectedDays.includes(day)}
                                  onCheckedChange={() => handleDayToggle(day)}
                                />
                                <Label
                                  htmlFor={`day-${day}`}
                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {day}
                                </Label>
                              </div>
                            ))}
                          </div>
                          {newBlock.selectedDays.length > 0 && (
                            <p className="text-xs text-muted-foreground">
                              Selected: {newBlock.selectedDays.join(", ")}
                            </p>
                          )}
                        </div>
                      )}

                      {newBlock.applyTo === "calendar-picker" && (
                        <div className="space-y-3">
                          <Label>Select Dates from Calendar</Label>
                          <div className="p-4 border rounded-lg bg-muted/20">
                            <div className="grid grid-cols-7 gap-1 mb-3">
                              {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                                <div key={day} className="text-center text-xs font-semibold text-muted-foreground p-1">
                                  {day}
                                </div>
                              ))}
                            </div>
                            <div className="grid grid-cols-7 gap-1 max-h-40 overflow-y-auto">
                              {calendarDays.map((day) => {
                                const isSelected = newBlock.calendarSelectedDates.includes(day)
                                return (
                                  <button
                                    key={day}
                                    type="button"
                                    onClick={() => handleCalendarDateToggle(day)}
                                    className={`
                                      p-2 text-sm rounded-lg transition-all duration-200 font-medium hover:scale-105
                                      ${
                                        isSelected
                                          ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md"
                                          : "hover:bg-muted/60"
                                      }
                                    `}
                                  >
                                    {day}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                          {newBlock.calendarSelectedDates.length > 0 && (
                            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                              <p className="text-sm text-primary font-medium">
                                Selected dates: {newBlock.calendarSelectedDates.join(", ")}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {newBlock.calendarSelectedDates.length} day(s) selected
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {newBlock.applyTo === "all-month" && (
                        <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                          <p className="text-sm text-primary font-medium">
                            This will add the routine to all 30 days of the month
                          </p>
                        </div>
                      )}
                    </div>

                    <Button onClick={handleAddBlock} className="w-full">
                      {newBlock.applyTo === "single"
                        ? "Add Block"
                        : newBlock.applyTo === "all-month"
                          ? "Add to All Days"
                          : newBlock.applyTo === "specific-week"
                            ? `Add to Week ${newBlock.selectedWeek}`
                            : newBlock.applyTo === "calendar-picker"
                              ? `Add to ${newBlock.calendarSelectedDates.length} Selected Dates`
                              : `Add to ${newBlock.selectedDays.length} Selected Days`}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
              <CardContent className="p-6 space-y-4">
                {routineBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    className={`
                      group flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all duration-200 hover:shadow-md
                      ${
                        block.type === "fixed"
                          ? "border-l-primary bg-gradient-to-r from-primary/5 to-primary/2"
                          : block.type === "flexible"
                            ? "border-l-accent bg-gradient-to-r from-accent/5 to-accent/2"
                            : "border-l-muted-foreground bg-gradient-to-r from-muted/20 to-muted/10"
                      }
                    `}
                  >
                    <div className="text-base font-mono text-primary font-bold min-w-[80px]">{block.time}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-base">{block.activity}</p>
                      {block.hub && <p className="text-sm text-muted-foreground">{block.hub}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      {block.type === "fixed" && (
                        <Badge variant="secondary" className="text-xs bg-gradient-to-r from-primary/10 to-primary/5">
                          Fixed
                        </Badge>
                      )}
                      {block.type === "flexible" && (
                        <Badge variant="outline" className="text-xs">
                          Flexible
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleDeleteBlock(block.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
