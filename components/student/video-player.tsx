"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Settings, 
  SkipForward, 
  SkipBack,
  BookOpen,
  CheckCircle,
  Clock,
  Award,
  Star,
  ArrowLeft,
  FileText,
  MessageSquare,
  Download
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import type { VideoModule, VideoChapter } from "@/types/learning"

// Mock video data
const mockVideoModule: VideoModule = {
  id: "fire-safety-video",
  title: "Fire Safety Fundamentals",
  description: "Comprehensive guide to fire safety protocols and emergency procedures",
  category: "fire",
  type: "video",
  difficulty: "beginner",
  estimatedTime: 25,
  points: 100,
  status: "available",
  progress: 35,
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  duration: 1500, // 25 minutes
  thumbnailUrl: "/thumbnails/fire-safety.jpg",
  tags: ["fire", "safety", "emergency", "evacuation"],
  createdAt: "2024-12-01",
  updatedAt: "2024-12-10",
  chapters: [
    {
      id: "intro",
      title: "Introduction to Fire Safety",
      startTime: 0,
      endTime: 300,
      description: "Overview of fire safety principles and importance"
    },
    {
      id: "prevention",
      title: "Fire Prevention Techniques",
      startTime: 300,
      endTime: 600,
      description: "Learn how to prevent fires in various environments"
    },
    {
      id: "detection",
      title: "Fire Detection Systems",
      startTime: 600,
      endTime: 900,
      description: "Understanding smoke detectors and alarm systems"
    },
    {
      id: "response",
      title: "Emergency Response Procedures",
      startTime: 900,
      endTime: 1200,
      description: "Step-by-step response to fire emergencies"
    },
    {
      id: "evacuation",
      title: "Safe Evacuation Methods",
      startTime: 1200,
      endTime: 1500,
      description: "Proper evacuation techniques and exit strategies"
    }
  ],
  transcript: `Welcome to Fire Safety Fundamentals. In this comprehensive course, you'll learn essential fire safety protocols...`,
  subtitles: ["English", "Hindi", "Spanish"]
}

const mockNotes = [
  {
    id: "1",
    timestamp: 245,
    content: "Remember: Stop, Drop, and Roll technique",
    createdAt: "2024-12-10T10:30:00Z"
  },
  {
    id: "2",
    timestamp: 567,
    content: "Check smoke detector batteries monthly",
    createdAt: "2024-12-10T10:45:00Z"
  }
]

interface VideoPlayerProps {
  moduleId: string
  onComplete?: (moduleId: string, timeWatched: number, score: number) => void
  onProgress?: (moduleId: string, progress: number) => void
  onBackToDashboard?: () => void
}

export function VideoPlayer({ 
  moduleId, 
  onComplete, 
  onProgress, 
  onBackToDashboard 
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [currentChapter, setCurrentChapter] = useState(0)
  const [watchedSegments, setWatchedSegments] = useState<number[]>([])
  const [notes, setNotes] = useState(mockNotes)
  const [newNote, setNewNote] = useState("")
  const [showSettings, setShowSettings] = useState(false)

  const module = mockVideoModule // In real app, fetch by moduleId

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)
    
    video.addEventListener('timeupdate', updateTime)
    video.addEventListener('loadedmetadata', updateDuration)
    video.addEventListener('ended', handleVideoComplete)

    return () => {
      video.removeEventListener('timeupdate', updateTime)
      video.removeEventListener('loadedmetadata', updateDuration)
      video.removeEventListener('ended', handleVideoComplete)
    }
  }, [])

  useEffect(() => {
    // Update current chapter based on time
    const chapter = module.chapters?.findIndex(
      (ch) => currentTime >= ch.startTime && currentTime < ch.endTime
    )
    if (chapter !== undefined && chapter !== -1) {
      setCurrentChapter(chapter)
    }

    // Track watched segments for completion calculation
    const segmentIndex = Math.floor(currentTime / 30) // 30-second segments
    if (!watchedSegments.includes(segmentIndex)) {
      setWatchedSegments([...watchedSegments, segmentIndex])
    }

    // Report progress
    const progress = duration > 0 ? (currentTime / duration) * 100 : 0
    onProgress?.(moduleId, progress)
  }, [currentTime, duration, moduleId, onProgress, watchedSegments, module.chapters])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const video = videoRef.current
    if (!video) return

    const newTime = (value[0] / 100) * duration
    video.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (value: number[]) => {
    const video = videoRef.current
    if (!video) return

    const newVolume = value[0] / 100
    video.volume = newVolume
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const changePlaybackSpeed = (speed: number) => {
    const video = videoRef.current
    if (!video) return

    video.playbackRate = speed
    setPlaybackSpeed(speed)
    setShowSettings(false)
  }

  const skipForward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.min(video.currentTime + 10, duration)
  }

  const skipBackward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.max(video.currentTime - 10, 0)
  }

  const jumpToChapter = (chapterIndex: number) => {
    const video = videoRef.current
    const chapter = module.chapters?.[chapterIndex]
    if (!video || !chapter) return

    video.currentTime = chapter.startTime
    setCurrentChapter(chapterIndex)
  }

  const handleVideoComplete = () => {
    const completionPercentage = (watchedSegments.length / Math.ceil(duration / 30)) * 100
    const score = Math.min(100, Math.round(completionPercentage))
    
    onComplete?.(moduleId, currentTime, score)
    
    toast({
      title: "Video Completed!",
      description: `You've earned ${module.points} points for completing this module.`,
    })
  }

  const addNote = () => {
    if (!newNote.trim()) return

    const note = {
      id: Date.now().toString(),
      timestamp: currentTime,
      content: newNote,
      createdAt: new Date().toISOString()
    }

    setNotes([...notes, note])
    setNewNote("")
    
    toast({
      title: "Note Added",
      description: "Your note has been saved successfully.",
    })
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Button variant="ghost" onClick={onBackToDashboard} className="self-start sm:self-auto">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </Button>
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-bold">{module.title}</h1>
          <p className="text-muted-foreground text-sm sm:text-base">{module.description}</p>
        </div>
        <Badge variant="outline" className="capitalize text-xs sm:text-sm">
          {module.difficulty}
        </Badge>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        {/* Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="relative bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  className="w-full aspect-video"
                  src={module.videoUrl}
                  poster={module.thumbnailUrl}
                  onClick={togglePlay}
                />
                
                {/* Video Controls */}
                {showControls && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 sm:p-4">
                    <div className="space-y-2 sm:space-y-3">
                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <Slider
                          value={[progressPercentage]}
                          onValueChange={handleSeek}
                          max={100}
                          step={0.1}
                          className="cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-white/80">
                          <span>{formatTime(currentTime)}</span>
                          <span>{formatTime(duration)}</span>
                        </div>
                      </div>

                      {/* Control Buttons */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 sm:gap-3">
                          <Button size="sm" variant="ghost" onClick={skipBackward} className="hidden sm:inline-flex">
                            <SkipBack className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={togglePlay}>
                            {isPlaying ? <Pause className="h-4 w-4 sm:h-5 sm:w-5" /> : <Play className="h-4 w-4 sm:h-5 sm:w-5" />}
                          </Button>
                          <Button size="sm" variant="ghost" onClick={skipForward} className="hidden sm:inline-flex">
                            <SkipForward className="h-4 w-4" />
                          </Button>
                          
                          <div className="hidden sm:flex items-center gap-2">
                            <Button size="sm" variant="ghost" onClick={toggleMute}>
                              {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                            </Button>
                            <Slider
                              value={[isMuted ? 0 : volume * 100]}
                              onValueChange={handleVolumeChange}
                              max={100}
                              className="w-16 sm:w-20"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-1 sm:gap-2">
                          <div className="relative">
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => setShowSettings(!showSettings)}
                              className="hidden sm:inline-flex"
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                            {showSettings && (
                              <div className="absolute bottom-full mb-2 right-0 bg-black/90 rounded-lg p-2 min-w-32">
                                <p className="text-xs text-white/80 mb-2">Playback Speed</p>
                                {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                                  <Button
                                    key={speed}
                                    size="sm"
                                    variant="ghost"
                                    className={`w-full text-left justify-start text-white ${
                                      speed === playbackSpeed ? 'bg-white/20' : ''
                                    }`}
                                    onClick={() => changePlaybackSpeed(speed)}
                                  >
                                    {speed}x
                                  </Button>
                                ))}
                              </div>
                            )}
                          </div>
                          <Button size="sm" variant="ghost" className="hidden sm:inline-flex">
                            <Maximize className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Video Info */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Learning Progress
                  </CardTitle>
                  <CardDescription>
                    Track your progress through this module
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{Math.round(progressPercentage)}%</div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={progressPercentage} className="mb-4" />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="h-4 w-4 text-blue-500" />
                    <span className="font-semibold">{formatTime(currentTime)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Watched</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="font-semibold">{module.points}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Points</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span className="font-semibold">{Math.round(progressPercentage)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Tabs defaultValue="chapters" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="chapters">Chapters</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="chapters">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Course Chapters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {module.chapters?.map((chapter, index) => (
                    <div
                      key={chapter.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        index === currentChapter 
                          ? 'bg-primary/10 border-primary' 
                          : 'hover:bg-muted'
                      }`}
                      onClick={() => jumpToChapter(index)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">
                          {index + 1}. {chapter.title}
                        </span>
                        {index === currentChapter && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {chapter.description}
                      </p>
                      <div className="text-xs text-muted-foreground">
                        {formatTime(chapter.startTime)} - {formatTime(chapter.endTime)}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">My Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Add a note at current timestamp..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="w-full p-2 border rounded-md text-sm"
                      onKeyDown={(e) => e.key === 'Enter' && addNote()}
                    />
                    <Button size="sm" onClick={addNote} className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Add Note
                    </Button>
                  </div>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {notes.map((note) => (
                      <div key={note.id} className="p-2 bg-muted rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-xs h-6 px-2"
                            onClick={() => {
                              const video = videoRef.current
                              if (video) video.currentTime = note.timestamp
                            }}
                          >
                            {formatTime(note.timestamp)}
                          </Button>
                        </div>
                        <p className="text-sm">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="resources">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Transcript
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Course Materials (PDF)
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Take Quiz
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}