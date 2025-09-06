"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FloatingPlusButtonProps {
  hasHubs: boolean
  onCreateHub: () => void
  onJoinHub: () => void
  onAddRoutine?: () => void
  onAddTask?: () => void
}

export function FloatingPlusButton({
  hasHubs,
  onCreateHub,
  onJoinHub,
  onAddRoutine,
  onAddTask,
}: FloatingPlusButtonProps) {
  const [showModal, setShowModal] = useState(false)

  const handleCreateHub = () => {
    setShowModal(false)
    onCreateHub()
  }

  const handleJoinHub = () => {
    setShowModal(false)
    onJoinHub()
  }

  const handleAddRoutine = () => {
    setShowModal(false)
    onAddRoutine?.()
  }

  const handleAddTask = () => {
    setShowModal(false)
    onAddTask?.()
  }

  return (
    <>
      <Button
        size="lg"
        className="fixed bottom-24 sm:bottom-20 right-4 sm:right-6 h-12 w-12 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 z-50 bg-primary hover:bg-primary/90"
        onClick={() => setShowModal(true)}
      >
        <Plus className="h-5 w-5" />
      </Button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-sm mx-4">
            <CardHeader className="pb-4">
              <CardTitle className="text-center">{hasHubs ? "Quick Actions" : "Get Started"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pb-6">
              <Button className="w-full h-12 flex flex-col gap-1 py-2" variant="default" onClick={handleCreateHub}>
                <span className="font-medium">Create Hub</span>
                <span className="text-xs text-primary-foreground/80">Set up a new training hub as admin</span>
              </Button>

              <Button
                className="w-full h-12 flex flex-col gap-1 py-2 bg-transparent"
                variant="outline"
                onClick={handleJoinHub}
              >
                <span className="font-medium">Join Hub</span>
                <span className="text-xs text-muted-foreground">Become a member of existing hub</span>
              </Button>

              {hasHubs && (
                <>
                  <Button
                    className="w-full h-12 flex flex-col gap-1 py-2 bg-transparent"
                    variant="outline"
                    onClick={handleAddRoutine}
                  >
                    <span className="font-medium">Add Routine</span>
                    <span className="text-xs text-muted-foreground">Create a new training routine</span>
                  </Button>

                  <Button
                    className="w-full h-12 flex flex-col gap-1 py-2 bg-transparent"
                    variant="outline"
                    onClick={handleAddTask}
                  >
                    <span className="font-medium">Add Task</span>
                    <span className="text-xs text-muted-foreground">Create a new training task</span>
                  </Button>
                </>
              )}

              <Button variant="ghost" className="w-full mt-4" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
