"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Send, X, Bot, User, Upload, Image as ImageIcon } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "text" | "image"
  imageUrl?: string
}

interface FloatingChatbotProps {
  organizationLevel?: boolean
}

export function FloatingChatbot({ organizationLevel = false }: FloatingChatbotProps) {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: `Hello! I'm your AI assistant for disaster preparedness. I can help you with emergency procedures, safety protocols, and answer basic questions. ${organizationLevel ? "As an organization user, you can also upload images for safety analysis." : ""}`,
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    // Try multiple scroll methods for better compatibility
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" })
    }
    
    // Also try scrolling the ScrollArea container
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    // Scroll to bottom whenever messages change or typing state changes
    const timeoutId = setTimeout(scrollToBottom, 50)
    return () => clearTimeout(timeoutId)
  }, [messages, isTyping])

  // Scroll to bottom when chat opens
  useEffect(() => {
    if (isOpen) {
      const timeoutId = setTimeout(scrollToBottom, 200) // Slightly longer delay for initial open
      return () => clearTimeout(timeoutId)
    }
  }, [isOpen])

  const getAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("fire") || lowerMessage.includes("evacuation")) {
      return "🔥 **Fire Emergency Protocol:**\n1. Stay calm and alert others\n2. Use the nearest safe exit route\n3. Never use elevators\n4. Meet at designated assembly point\n5. Call emergency services (101)\n6. Do not re-enter the building until cleared by authorities"
    }

    if (lowerMessage.includes("earthquake")) {
      return "🌍 **Earthquake Response:**\n1. DROP: Get under sturdy desk/table\n2. COVER: Protect your head and neck\n3. HOLD ON: Stay in position until shaking stops\n4. If outdoors, stay away from buildings\n5. After shaking, evacuate if building is damaged\n6. Check for injuries and hazards"
    }

    if (lowerMessage.includes("flood") || lowerMessage.includes("water")) {
      return "💧 **Flood Safety Measures:**\n1. Move to higher ground immediately\n2. Avoid walking/driving through flood water\n3. Stay away from electrical equipment\n4. Listen to emergency broadcasts\n5. Have emergency supplies ready\n6. Never attempt to cross flowing water"
    }

    if (lowerMessage.includes("first aid") || lowerMessage.includes("medical")) {
      return "🩹 **Basic First Aid:**\n1. Check for consciousness and breathing\n2. Call emergency services (108)\n3. Control bleeding with direct pressure\n4. Keep the person warm and comfortable\n5. Do not move severely injured persons\n6. Stay with the person until help arrives"
    }

    if (lowerMessage.includes("kit") || lowerMessage.includes("supplies")) {
      return "🎒 **Emergency Kit Essentials:**\n• Water (1 gallon per person per day)\n• Non-perishable food (3-day supply)\n• Flashlight and extra batteries\n• First aid kit\n• Whistle for signaling\n• Important documents (copies)\n• Cash and credit cards\n• Emergency contact list"
    }

    if (lowerMessage.includes("drill") || lowerMessage.includes("practice")) {
      return "📋 **Emergency Drills:**\n• Practice evacuations monthly\n• Know all exit routes from your location\n• Identify assembly points\n• Time your evacuation\n• Practice with different scenarios\n• Include people with disabilities\n• Review and improve procedures regularly"
    }

    if (lowerMessage.includes("contact") || lowerMessage.includes("phone") || lowerMessage.includes("number")) {
      return "📞 **Emergency Contact Numbers:**\n• Fire: 101\n• Police: 100\n• Medical Emergency: 108\n• Disaster Management: 1070\n• National Emergency Response: 112\n• Gas Leak: 1906\n\nAlways program these numbers in your phone!"
    }

    if (lowerMessage.includes("help") || lowerMessage.includes("what") || lowerMessage.includes("how")) {
      return "🤖 **I can help you with:**\n• Fire safety procedures\n• Earthquake response\n• Flood safety measures\n• First aid basics\n• Emergency kit preparation\n• Drill procedures\n• Emergency contacts\n• General disaster preparedness\n\nJust ask me about any emergency topic!"
    }

    return "Thank you for your question! I specialize in disaster preparedness and emergency procedures. You can ask me about fire safety, earthquake response, flood preparedness, first aid, emergency kits, evacuation drills, or any other safety-related topics. How can I help you stay prepared?"
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && !uploadedImage) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: uploadedImage ? "Uploaded image for analysis" : inputMessage,
      sender: "user",
      timestamp: new Date(),
      type: uploadedImage ? "image" : "text",
      imageUrl: uploadedImage ? URL.createObjectURL(uploadedImage) : undefined,
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)
    
    // Scroll after user message is added
    setTimeout(scrollToBottom, 100)

    let responseContent = ""
    if (uploadedImage) {
      // Simulate image analysis for organization users
      responseContent = organizationLevel
        ? "🔍 **Image Analysis Complete:**\n\nI've analyzed your uploaded image. Based on the visual assessment:\n\n✅ **Observations:**\n• Safety equipment appears to be in good condition\n• Exit routes are clearly marked\n• Emergency signage is visible\n\n⚠️ **Recommendations:**\n• Ensure regular maintenance of safety equipment\n• Consider adding additional lighting for emergency exits\n• Review evacuation procedures with all personnel\n\n📊 **Safety Score: 85/100**\n\nWould you like specific recommendations for improvement?"
        : "I can see you've uploaded an image. For detailed image analysis, this feature is available for organization-level users. However, I can still help you with general safety questions!"
      setUploadedImage(null)
    } else {
      responseContent = await getAIResponse(inputMessage)
    }

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: responseContent,
      sender: "bot",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botMessage])
    setIsTyping(false)
    
    // Scroll after bot message is added
    setTimeout(scrollToBottom, 100)
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedImage(file)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse z-50"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-2xl z-50 animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot className="h-5 w-5 text-primary" />
                AI Assistant
                {organizationLevel && (
                  <Badge variant="secondary" className="text-xs">
                    ORG+
                  </Badge>
                )}
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex flex-col h-[420px]">
            {/* Messages */}
            <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {message.sender === "bot" ? (
                          <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        ) : (
                          <User className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="space-y-2">
                          {message.type === "image" && message.imageUrl && (
                            <img
                              src={message.imageUrl}
                              alt="Uploaded"
                              className="max-w-full h-20 object-cover rounded"
                            />
                          )}
                          <p className="text-sm whitespace-pre-line">{message.content}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-muted-foreground rounded-lg p-3 max-w-[80%]">
                      <div className="flex items-center gap-2">
                        <Bot className="h-4 w-4" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} className="h-1" />
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t space-y-2">
              {uploadedImage && (
                <div className="flex items-center gap-2 p-2 bg-muted rounded">
                  <ImageIcon className="h-4 w-4" />
                  <span className="text-sm truncate flex-1">{uploadedImage.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setUploadedImage(null)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about emergency procedures..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1"
                />
                {organizationLevel && (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-shrink-0"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                )}
                <Button onClick={handleSendMessage} size="icon" className="flex-shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}