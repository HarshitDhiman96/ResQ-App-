"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Camera, Mail, Users, Building, Shield, Upload } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserRole } from "@/types/auth";

export function SignupForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    role: "student" as UserRole,
    profilePhoto: null as File | null,
    previewUrl: "" as string
  });
  const [isLoading, setIsLoading] = useState(false);
  const { signupWithGoogle } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile photo handling
  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please select a valid image file");
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be smaller than 5MB");
        return;
      }
      
      setFormData(prev => ({ ...prev, profilePhoto: file }));
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, previewUrl: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setFormData(prev => ({ ...prev, profilePhoto: null, previewUrl: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleGoogleSignIn = async () => {
    // Validate required fields
    if (!formData.fullName.trim()) {
      toast.error("Please enter your full name");
      return;
    }

    setIsLoading(true);
    try {
      // Pass the selected role and user data to Google signup
      await signupWithGoogle(formData.role, {
        displayName: formData.fullName,
        profilePhoto: formData.profilePhoto
      });
      
      toast.success("Account created successfully! 🎉", {
        description: "Please sign in to access your account.",
        duration: 6000,
      });
      
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error: any) {
      console.error('Google signup error:', error);
      
      if (error.code === 'auth/popup-closed-by-user') {
        toast.error("Sign-up was cancelled");
      } else if (error.message?.includes('already exists')) {
        toast.success("Account already exists! 🎉", {
          description: "Please sign in to access your account.",
          duration: 6000,
        });
        setTimeout(() => {
          router.push("/");
        }, 2000);
      } else {
        toast.error(error.message || "Failed to create account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "student":
        return <Users className="h-4 w-4" />;
      case "admin":
        return <Building className="h-4 w-4" />;
      case "authority":
        return <Shield className="h-4 w-4" />;
    }
  };

  const getRoleDescription = (role: UserRole) => {
    switch (role) {
      case "student":
        return "Access learning modules, quizzes, and safety drills";
      case "admin":
        return "Manage institution, students, and disaster preparedness";
      case "authority":
        return "Monitor regional disaster management and issue alerts";
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-blue-600">Create Account</CardTitle>
          <CardDescription className="text-gray-600">Join our disaster management platform</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Photo Section */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="h-20 w-20 border-2 border-blue-200">
                <AvatarImage 
                  src={formData.previewUrl} 
                  alt="Profile preview"
                  className="object-cover"
                />
                <AvatarFallback className="bg-blue-100 text-blue-600 text-lg font-semibold">
                  {formData.fullName ? getInitials(formData.fullName) : <Camera className="h-8 w-8" />}
                </AvatarFallback>
              </Avatar>
              
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0 shadow-md"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-600">Profile Photo (Optional)</p>
              {formData.profilePhoto && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={removePhoto}
                  className="text-red-500 hover:text-red-600 mt-1"
                >
                  Remove Photo
                </Button>
              )}
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
              required
            />
          </div>

          {/* Role Selection */}
          <div className="space-y-3">
            <Label>Select your role *</Label>
            <div className="grid gap-3">
              {(["student", "admin", "authority"] as UserRole[]).map((roleOption) => (
                <div
                  key={roleOption}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    formData.role === roleOption
                      ? "border-blue-500 bg-blue-50 shadow-sm"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, role: roleOption }))}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded ${
                      formData.role === roleOption ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      {getRoleIcon(roleOption)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm capitalize">
                        {roleOption === "admin" ? "Institute Administrator" : 
                         roleOption === "authority" ? "Disaster Management Authority" : 
                         "Student"}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {getRoleDescription(roleOption)}
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      formData.role === roleOption 
                        ? "bg-blue-500 border-blue-500" 
                        : "border-gray-300"
                    }`}>
                      {formData.role === roleOption && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Google Sign-up Button */}
          <Button
            onClick={handleGoogleSignIn}
            disabled={isLoading || !formData.fullName.trim()}
            className="w-full h-12 text-lg"
            size="lg"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 animate-spin rounded-full border-2 border-white border-t-transparent mr-3" />
                Creating Account...
              </>
            ) : (
              <>
                <Mail className="w-5 h-5 mr-3" />
                Create Account with Google
              </>
            )}
          </Button>

          {/* Account Info */}
          <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-700 font-medium">
              💡 <strong>Creating account as:</strong> {formData.role === "admin" ? "Institute Administrator" : 
                                                         formData.role === "authority" ? "Disaster Management Authority" : 
                                                         "Student"}
            </p>
            {formData.fullName && (
              <p className="text-xs text-blue-600 mt-1">
                Name: <strong>{formData.fullName}</strong>
              </p>
            )}
          </div>

          {/* Sign In Link */}
          <div className="text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Button 
              variant="link" 
              className="p-0 h-auto font-semibold"
              onClick={() => router.push("/")}
            >
              Sign in
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}