"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter, Download, Mail } from "lucide-react"

interface Student {
  id: string
  name: string
  email: string
  class: string
  quizzesCompleted: number
  totalQuizzes: number
  points: number
  lastActive: string
  status: "active" | "inactive"
  avatar?: string
}

interface StudentListProps {
  students: Student[]
  onContactStudent: (studentId: string) => void
  onExportData: () => void
}

export function StudentList({ students, onContactStudent, onExportData }: StudentListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all")

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.class.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || student.status === filterStatus

    return matchesSearch && matchesFilter
  })

  const getCompletionRate = (completed: number, total: number) => {
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Student Management</CardTitle>
            <CardDescription>Monitor student progress and engagement</CardDescription>
          </div>
          <Button variant="outline" onClick={onExportData}>
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() =>
              setFilterStatus(filterStatus === "all" ? "active" : filterStatus === "active" ? "inactive" : "all")
            }
          >
            <Filter className="mr-2 h-4 w-4" />
            {filterStatus === "all" ? "All Students" : filterStatus === "active" ? "Active Only" : "Inactive Only"}
          </Button>
        </div>

        {/* Student List */}
        <div className="space-y-3">
          {filteredStudents.map((student) => (
            <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                  <AvatarFallback>
                    {student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{student.name}</p>
                    <Badge variant={student.status === "active" ? "default" : "secondary"}>{student.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{student.email}</p>
                  <p className="text-xs text-muted-foreground">Class: {student.class}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {student.quizzesCompleted}/{student.totalQuizzes} quizzes
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {getCompletionRate(student.quizzesCompleted, student.totalQuizzes)}% completion
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">{student.points} pts</p>
                  <p className="text-xs text-muted-foreground">Last active: {student.lastActive}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onContactStudent(student.id)}>
                  <Mail className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No students found matching your criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
