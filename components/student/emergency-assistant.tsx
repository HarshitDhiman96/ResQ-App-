"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Send, Phone, MapPin } from "lucide-react"

interface EmergencyAssistantProps {
  onEmergencyCall: () => void
}

export function EmergencyAssistant({ onEmergencyCall }: EmergencyAssistantProps) {
  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState([
    {
      id: "1",
      type: "bot" as const,
      content:
        "Hello! I'm your emergency assistant. Ask me anything about disaster preparedness or emergency procedures.",
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)

  const quickQuestions = [
    "What to do during an earthquake?",
    "Fire evacuation procedure",
    "Flood safety measures",
    "Emergency contact numbers",
  ]

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || question
    if (!text.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      type: "user" as const,
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setQuestion("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateResponse(text)
      const botMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot" as const,
        content: botResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsLoading(false)
    }, 1500)
  }

  const generateResponse = (question: string) => {
    const lowerQuestion = question.toLowerCase()

    if (lowerQuestion.includes("earthquake")) {
      return "During an earthquake: 1) DROP to hands and knees, 2) TAKE COVER under a desk/table, 3) HOLD ON until shaking stops. If outdoors, move away from buildings. After shaking stops, evacuate if building is damaged."
    }

    if (lowerQuestion.includes("fire")) {
      return "Fire evacuation: 1) Stay calm and alert others, 2) Use nearest exit, never elevators, 3) Stay low if there's smoke, 4) Feel doors before opening, 5) Meet at designated assembly point, 6) Call 101 (Fire Department)."
    }

    if (lowerQuestion.includes("flood")) {
      return "Flood safety: 1) Move to higher ground immediately, 2) Avoid walking/driving through flood water, 3) Stay away from electrical equipment if wet, 4) Listen to emergency broadcasts, 5) Have emergency kit ready."
    }

    if (lowerQuestion.includes("contact") || lowerQuestion.includes("number")) {
      return "Emergency Numbers: 🚨 Police: 100, 🔥 Fire: 101, 🚑 Ambulance: 108, 📞 Disaster Management: 1078, ⛑️ Women Helpline: 1091. Save these numbers in your phone!"
    }

    return "I understand you're asking about emergency procedures. For immediate emergencies, call 112 (National Emergency Number). For specific guidance, please contact your institution's safety officer or refer to your emergency manual."
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          Emergency Assistant
        </CardTitle>
        <CardDescription>Get instant help with disaster preparedness questions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Emergency Actions */}
        <div className="flex gap-2">
          <Button variant="destructive" size="sm" onClick={onEmergencyCall} className="flex-1">
            <Phone className="mr-2 h-4 w-4" />
            Emergency Call
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <MapPin className="mr-2 h-4 w-4" />
            Find Exits
          </Button>
        </div>

        {/* Chat Messages */}
        <div className="max-h-60 overflow-y-auto space-y-3 p-3 bg-muted/30 rounded-lg">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] p-2 rounded-lg text-sm ${
                  message.type === "user" ? "bg-primary text-primary-foreground" : "bg-background border"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-background border p-2 rounded-lg text-sm">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>
                  Thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Quick Questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((q) => (
              <Badge
                key={q}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleSendMessage(q)}
              >
                {q}
              </Badge>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            placeholder="Ask about emergency procedures..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <Button size="icon" onClick={() => handleSendMessage()} disabled={!question.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
