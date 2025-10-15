"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Shield, LogOut, User, Settings, Moon, Sun, Menu, Home, BookOpen, Trophy, AlertTriangle } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useState } from "react"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  const handleLogoClick = () => {
    if (user) {
      // Navigate to dashboard based on user role
      switch (user.role) {
        case "student":
          router.push("/student")
          break
        case "admin":
          router.push("/admin")
          break
        case "authority":
          router.push("/authority")
          break
        default:
          router.push("/")
      }
    } else {
      router.push("/")
    }
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "student":
        return "secondary"
      case "admin":
        return "default"
      case "authority":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "student":
        return "Student"
      case "admin":
        return "Administrator"
      case "authority":
        return "Authority"
      default:
        return role
    }
  }

  const navigationItems = [
    {
      label: "Dashboard",
      icon: Home,
      href: user?.role === "student" ? "/student" : user?.role === "admin" ? "/admin" : "/authority",
    },
    ...(user?.role === "student" ? [
      { label: "Learning", icon: BookOpen, href: "/learning" },
      { label: "Rewards", icon: Trophy, href: "/rewards" },
    ] : []),
    { label: "Emergency", icon: AlertTriangle, href: "/emergency" },
  ]

  const handleNavigation = (href: string) => {
    router.push(href)
    setIsOpen(false)
  }

  if (!user) return null

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleLogoClick}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-1"
            aria-label="Go to home page"
          >
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg hidden sm:inline">DisasterPrep</span>
          </button>
          <Badge 
            variant={getRoleBadgeVariant(user.role)}
            className="hidden md:inline-flex"
          >
            {getRoleLabel(user.role)}
          </Badge>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                onClick={() => handleNavigation(item.href)}
                className="flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                <span className="hidden lg:inline">{item.label}</span>
              </Button>
            )
          })}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Logout Button - Prominent */}
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleLogout}
            className="hidden md:flex items-center gap-2 text-destructive hover:text-destructive border-destructive/20 hover:border-destructive/40"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col space-y-6 mt-6">
                {/* User Info */}
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <Avatar className="h-10 w-10">
                    <AvatarImage 
                      src={getAvatarUrl(user, 40)} 
                      alt={user.name}
                      onError={(e) => {
                        // Fallback to generated avatar on error
                        const target = e.target as HTMLImageElement
                        target.src = getAvatarUrl({ name: user.name }, 40)
                      }}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    <Badge 
                      variant={getRoleBadgeVariant(user.role)}
                      className="mt-1 text-xs"
                    >
                      {getRoleLabel(user.role)}
                    </Badge>
                  </div>
                </div>

                {/* Navigation Items */}
                <div className="space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <Button
                        key={item.href}
                        variant="ghost"
                        className="w-full justify-start gap-3 h-12"
                        onClick={() => handleNavigation(item.href)}
                      >
                        <Icon className="h-5 w-5" />
                        {item.label}
                      </Button>
                    )
                  })}
                </div>

                {/* Divider */}
                <div className="border-t" />

                {/* User Actions */}
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <User className="h-5 w-5" />
                    Profile
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                    <Settings className="h-5 w-5" />
                    Settings
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-3 h-12 text-destructive hover:text-destructive"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-5 w-5" />
                    Log out
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full hidden md:flex">
                <Avatar className="h-8 w-8">
                  <AvatarImage 
                    src={getAvatarUrl(user, 32)} 
                    alt={user.name}
                    onError={(e) => {
                      // Fallback to generated avatar on error
                      const target = e.target as HTMLImageElement
                      target.src = getAvatarUrl({ name: user.name }, 32)
                    }}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-xs">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  {user.institutionName && (
                    <p className="text-xs leading-none text-muted-foreground">{user.institutionName}</p>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}
