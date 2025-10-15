"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar, Clock, MapPin, Users, Plus, Edit, Trash2 } from "lucide-react"

interface Drill {
  id: string
  title: string
  type: "fire" | "earthquake" | "flood" | "general"
  date: string
  time: string
  location: string
  description: string
  participants: number
  status: "scheduled" | "active" | "completed"
  isVirtual: boolean
}

interface DrillManagementProps {
  drills: Drill[]
  onCreateDrill: (drill: Omit<Drill, "id" | "participants">) => void
  onEditDrill: (id: string, drill: Partial<Drill>) => void
  onDeleteDrill: (id: string) => void
}

export function DrillManagement({ drills, onCreateDrill, onEditDrill, onDeleteDrill }: DrillManagementProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newDrill, setNewDrill] = useState({
    title: "",
    type: "fire" as const,
    date: "",
    time: "",
    location: "",
    description: "",
    status: "scheduled" as const,
    isVirtual: false,
  })

  const handleCreateDrill = () => {
    onCreateDrill(newDrill)
    setNewDrill({
      title: "",
      type: "fire",
      date: "",
      time: "",
      location: "",
      description: "",
      status: "scheduled",
      isVirtual: false,
    })
    setIsCreateDialogOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "fire":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "earthquake":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      case "flood":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Drill Management</CardTitle>
            <CardDescription>Schedule and manage emergency drills for your institution</CardDescription>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Schedule Drill
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Schedule New Drill</DialogTitle>
                <DialogDescription>Create a new emergency drill for your students</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Drill Title</Label>
                  <Input
                    id="title"
                    value={newDrill.title}
                    onChange={(e) => setNewDrill({ ...newDrill, title: e.target.value })}
                    placeholder="Monthly Fire Drill"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="type">Drill Type</Label>
                  <Select
                    value={newDrill.type}
                    onValueChange={(value: any) => setNewDrill({ ...newDrill, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fire">Fire Drill</SelectItem>
                      <SelectItem value="earthquake">Earthquake Drill</SelectItem>
                      <SelectItem value="flood">Flood Drill</SelectItem>
                      <SelectItem value="general">General Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newDrill.date}
                      onChange={(e) => setNewDrill({ ...newDrill, date: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newDrill.time}
                      onChange={(e) => setNewDrill({ ...newDrill, time: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newDrill.location}
                    onChange={(e) => setNewDrill({ ...newDrill, location: e.target.value })}
                    placeholder="Main Building / Virtual Platform"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newDrill.description}
                    onChange={(e) => setNewDrill({ ...newDrill, description: e.target.value })}
                    placeholder="Brief description of the drill objectives..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateDrill}>Schedule Drill</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {drills.map((drill) => (
            <div key={drill.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h4 className="font-medium">{drill.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {drill.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {drill.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {drill.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {drill.participants} registered
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{drill.description}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <Badge className={getTypeColor(drill.type)}>{drill.type}</Badge>
                    <Badge className={getStatusColor(drill.status)}>{drill.status}</Badge>
                    {drill.isVirtual && <Badge variant="outline">Virtual</Badge>}
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onDeleteDrill(drill.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
