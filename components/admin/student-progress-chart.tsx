"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

interface StudentProgressChartProps {
  data: Array<{
    category: string
    completed: number
    total: number
    percentage: number
  }>
}

export function StudentProgressChart({ data }: StudentProgressChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Progress by Category</CardTitle>
        <CardDescription>Quiz completion rates across different disaster preparedness topics</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                name === "completed" ? `${value} completed` : `${value} total`,
                name === "completed" ? "Completed" : "Total",
              ]}
            />
            <Legend />
            <Bar dataKey="total" fill="hsl(var(--muted))" name="Total Quizzes" />
            <Bar dataKey="completed" fill="hsl(var(--primary))" name="Completed" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
