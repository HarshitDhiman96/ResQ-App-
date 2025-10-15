"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Trophy, 
  Star, 
  Award, 
  Target, 
  TrendingUp, 
  Crown,
  Flame,
  Zap,
  CheckCircle,
  Clock,
  Users,
  Medal,
  Gift,
  Sparkles,
  BookOpen,
  Calendar,
  BarChart3
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import type { Badge as BadgeType, UserRewards, Achievement, LeaderboardEntry } from "@/types/learning"

// Mock data for rewards and achievements
const mockUserRewards: UserRewards = {
  userId: "user-1",
  totalPoints: 2450,
  level: 12,
  currentStreak: 7,
  longestStreak: 15,
  badges: [
    {
      id: "fire-expert",
      name: "Fire Safety Expert",
      description: "Completed all fire safety modules with 90+ score",
      icon: "🔥",
      category: "fire",
      rarity: "rare",
      criteria: {
        type: "category_master",
        value: 90,
        category: "fire"
      },
      points: 200,
      unlockedAt: "2024-12-01T10:00:00Z"
    },
    {
      id: "streak-master",
      name: "Streak Master",
      description: "Maintained a 10-day learning streak",
      icon: "⚡",
      category: "consistency",
      rarity: "epic",
      criteria: {
        type: "streak",
        value: 10
      },
      points: 150,
      unlockedAt: "2024-12-05T15:30:00Z"
    },
    {
      id: "quiz-champion",
      name: "Quiz Champion",
      description: "Scored 100% on 5 different quizzes",
      icon: "🏆",
      category: "achievement",
      rarity: "legendary",
      criteria: {
        type: "score_threshold",
        value: 100
      },
      points: 300,
      unlockedAt: "2024-12-08T12:15:00Z"
    }
  ],
  achievements: [
    {
      id: "first-module",
      name: "First Steps",
      description: "Completed your first learning module",
      icon: "🎯",
      unlockedAt: "2024-11-28T14:20:00Z",
      points: 50
    },
    {
      id: "speed-learner",
      name: "Speed Learner",
      description: "Completed a module in under 15 minutes",
      icon: "⚡",
      unlockedAt: "2024-12-02T09:45:00Z",
      points: 75
    }
  ],
  rank: 3,
  weeklyPoints: 420,
  monthlyPoints: 1850
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: "user-2",
    userName: "Priya Singh",
    avatar: "/avatars/priya.jpg",
    points: 3200,
    level: 15,
    badges: 12,
    rank: 1,
    institution: "Delhi Public School",
    weeklyPoints: 580,
    monthlyPoints: 2100
  },
  {
    userId: "user-3",
    userName: "Rahul Sharma",
    avatar: "/avatars/rahul.jpg",
    points: 2890,
    level: 14,
    badges: 10,
    rank: 2,
    institution: "Mumbai International School",
    weeklyPoints: 520,
    monthlyPoints: 1950
  },
  {
    userId: "user-1",
    userName: "You",
    avatar: "/avatars/you.jpg",
    points: 2450,
    level: 12,
    badges: 8,
    rank: 3,
    institution: "St. Mary's School",
    weeklyPoints: 420,
    monthlyPoints: 1850
  },
  {
    userId: "user-4",
    userName: "Sneha Patel",
    avatar: "/avatars/sneha.jpg",
    points: 2200,
    level: 11,
    badges: 7,
    rank: 4,
    institution: "Bangalore Academy",
    weeklyPoints: 380,
    monthlyPoints: 1650
  },
  {
    userId: "user-5",
    userName: "Amit Kumar",
    avatar: "/avatars/amit.jpg",
    points: 1980,
    level: 10,
    badges: 6,
    rank: 5,
    institution: "Chennai Public School",
    weeklyPoints: 340,
    monthlyPoints: 1420
  }
]

const badgeRarityColors = {
  common: "bg-gray-100 text-gray-800 border-gray-300",
  rare: "bg-blue-100 text-blue-800 border-blue-300",
  epic: "bg-purple-100 text-purple-800 border-purple-300",
  legendary: "bg-yellow-100 text-yellow-800 border-yellow-300"
}

const levelRewards = [
  { level: 15, reward: "Expert Badge", unlocked: false },
  { level: 20, reward: "Mentor Status", unlocked: false },
  { level: 25, reward: "Custom Avatar", unlocked: false },
  { level: 30, reward: "Legendary Frame", unlocked: false }
]

interface RewardSystemProps {
  userRewards?: UserRewards
  onClaimReward?: (rewardId: string) => void
}

export function RewardSystem({ 
  userRewards = mockUserRewards, 
  onClaimReward 
}: RewardSystemProps) {
  const [selectedBadge, setSelectedBadge] = useState<BadgeType | null>(null)
  const [unclaimedRewards, setUnclaimedRewards] = useState<string[]>([])
  const [celebrationBadge, setCelebrationBadge] = useState<BadgeType | null>(null)

  const pointsToNextLevel = ((userRewards.level + 1) * 200) - (userRewards.totalPoints % 200)
  const currentLevelProgress = (userRewards.totalPoints % 200) / 200 * 100

  useEffect(() => {
    // Simulate new badge unlock
    const checkForNewBadges = () => {
      // This would normally check backend for newly earned badges
      // For demo, we'll simulate earning a badge after some interaction
    }

    checkForNewBadges()
  }, [])

  const celebrateNewBadge = (badge: BadgeType) => {
    setCelebrationBadge(badge)
    toast({
      title: "🎉 New Badge Unlocked!",
      description: `You've earned the "${badge.name}" badge!`,
    })
    
    setTimeout(() => setCelebrationBadge(null), 3000)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <Target className="h-6 w-6 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Celebration Animation */}
      {celebrationBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="max-w-md mx-4 text-center animate-bounce">
            <CardContent className="p-8">
              <div className="text-6xl mb-4">{celebrationBadge.icon}</div>
              <h3 className="text-2xl font-bold mb-2">Badge Unlocked!</h3>
              <h4 className="text-lg font-semibold text-primary mb-2">
                {celebrationBadge.name}
              </h4>
              <p className="text-muted-foreground mb-4">
                {celebrationBadge.description}
              </p>
              <div className="flex items-center justify-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-semibold">+{celebrationBadge.points} points</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <span className="text-2xl font-bold">{userRewards.totalPoints.toLocaleString()}</span>
            </div>
            <p className="text-sm text-muted-foreground">Total Points</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              <span className="text-2xl font-bold">{userRewards.level}</span>
            </div>
            <p className="text-sm text-muted-foreground">Level</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="text-2xl font-bold">{userRewards.currentStreak}</span>
            </div>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {getRankIcon(userRewards.rank)}
              <span className="text-2xl font-bold">#{userRewards.rank}</span>
            </div>
            <p className="text-sm text-muted-foreground">Global Rank</p>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Level Progress
          </CardTitle>
          <CardDescription>
            Level {userRewards.level} • {pointsToNextLevel} points to next level
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={currentLevelProgress} className="h-3" />
            <div className="flex justify-between items-center text-sm">
              <span>Level {userRewards.level}</span>
              <span className="font-medium">{Math.round(currentLevelProgress)}%</span>
              <span>Level {userRewards.level + 1}</span>
            </div>
            
            {/* Upcoming Rewards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
              {levelRewards.map((reward) => (
                <div 
                  key={reward.level}
                  className={`p-3 rounded-lg border ${
                    userRewards.level >= reward.level 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Level {reward.level}</p>
                      <p className="text-sm text-muted-foreground">{reward.reward}</p>
                    </div>
                    {userRewards.level >= reward.level ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Gift className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="badges" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="badges" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Badge Collection
              </CardTitle>
              <CardDescription>
                Showcase your expertise with earned badges
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {userRewards.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                      badgeRarityColors[badge.rarity]
                    }`}
                    onClick={() => setSelectedBadge(badge)}
                  >
                    <div className="text-center space-y-2">
                      <div className="text-4xl">{badge.icon}</div>
                      <h3 className="font-semibold text-sm">{badge.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {badge.rarity}
                      </Badge>
                      <div className="flex items-center justify-center gap-1 text-xs">
                        <Star className="h-3 w-3" />
                        <span>{badge.points}pts</span>
                      </div>
                    </div>
                    {badge.rarity === "legendary" && (
                      <Sparkles className="absolute top-2 right-2 h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                ))}
                
                {/* Locked badges preview */}
                {[1, 2, 3].map((i) => (
                  <div key={`locked-${i}`} className="p-4 rounded-lg border-2 border-dashed border-gray-300 text-center opacity-50">
                    <div className="text-4xl">🔒</div>
                    <h3 className="font-semibold text-sm mt-2">Locked Badge</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Complete more modules to unlock
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Badge Detail Modal */}
          {selectedBadge && (
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-3xl">{selectedBadge.icon}</span>
                  <div>
                    <h3 className="text-xl">{selectedBadge.name}</h3>
                    <Badge className={badgeRarityColors[selectedBadge.rarity]}>
                      {selectedBadge.rarity}
                    </Badge>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{selectedBadge.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Points Earned:</strong> {selectedBadge.points}
                  </div>
                  <div>
                    <strong>Unlocked:</strong> {formatDate(selectedBadge.unlockedAt!)}
                  </div>
                  <div>
                    <strong>Category:</strong> {selectedBadge.category}
                  </div>
                  <div>
                    <strong>Rarity:</strong> {selectedBadge.rarity}
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedBadge(null)}
                  className="w-full"
                >
                  Close
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Achievements
              </CardTitle>
              <CardDescription>
                Milestones you've reached in your learning journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userRewards.achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                    <div className="text-3xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{achievement.name}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>Unlocked: {formatDate(achievement.unlockedAt)}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          <span>{achievement.points} points</span>
                        </div>
                      </div>
                    </div>
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Global Leaderboard
              </CardTitle>
              <CardDescription>
                See how you rank against other learners
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockLeaderboard.map((entry) => (
                  <div 
                    key={entry.userId}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${
                      entry.userId === userRewards.userId 
                        ? 'bg-primary/5 border-primary' 
                        : 'bg-background'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {getRankIcon(entry.rank)}
                      <span className="font-bold text-lg">#{entry.rank}</span>
                    </div>
                    
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                      <span className="font-semibold">
                        {entry.userName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {entry.userName}
                        {entry.userId === userRewards.userId && (
                          <Badge variant="secondary" className="ml-2">You</Badge>
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground">{entry.institution}</p>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold">{entry.points.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        Level {entry.level} • {entry.badges} badges
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Weekly Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>This Week</span>
                    <span className="font-bold">{userRewards.weeklyPoints} points</span>
                  </div>
                  <Progress value={75} />
                  <p className="text-sm text-muted-foreground">
                    75 more points to unlock Weekly Champion badge
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Monthly Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>This Month</span>
                    <span className="font-bold">{userRewards.monthlyPoints} points</span>
                  </div>
                  <Progress value={62} />
                  <p className="text-sm text-muted-foreground">
                    650 more points to unlock Monthly Master badge
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}