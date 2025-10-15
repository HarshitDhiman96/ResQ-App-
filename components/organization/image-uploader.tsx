"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Upload, 
  Camera, 
  ImageIcon, 
  X, 
  CheckCircle, 
  AlertTriangle, 
  FileImage,
  Clock,
  MapPin
} from "lucide-react"

interface UploadedImage {
  id: string
  file: File
  preview: string
  category: string
  description: string
  location: string
  timestamp: Date
  status: "pending" | "uploaded" | "analyzed"
}

interface OrganizationImageUploaderProps {
  onImageUpload: (images: UploadedImage[]) => void
}

export function OrganizationImageUploader({ onImageUpload }: OrganizationImageUploaderProps) {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const categories = [
    "Fire Safety Equipment",
    "Emergency Exits",
    "First Aid Stations",
    "Evacuation Routes", 
    "Safety Signage",
    "Emergency Assembly Points",
    "Structural Safety",
    "General Safety"
  ]

  const handleFileSelection = (files: FileList) => {
    const newImages: UploadedImage[] = Array.from(files).map((file, index) => ({
      id: `${Date.now()}-${index}`,
      file,
      preview: URL.createObjectURL(file),
      category: categories[0],
      description: "",
      location: "",
      timestamp: new Date(),
      status: "pending"
    }))

    setUploadedImages(prev => [...prev, ...newImages])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelection(files)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileSelection(e.target.files)
    }
  }

  const updateImageDetails = (id: string, field: keyof UploadedImage, value: string) => {
    setUploadedImages(prev => 
      prev.map(img => 
        img.id === id ? { ...img, [field]: value } : img
      )
    )
  }

  const removeImage = (id: string) => {
    setUploadedImages(prev => {
      const updatedImages = prev.filter(img => img.id !== id)
      // Revoke object URL to prevent memory leaks
      const imageToRemove = prev.find(img => img.id === id)
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview)
      }
      return updatedImages
    })
  }

  const handleUploadToAdmin = async () => {
    if (uploadedImages.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const totalImages = uploadedImages.length
    for (let i = 0; i < totalImages; i++) {
      await new Promise(resolve => setTimeout(resolve, 800))
      setUploadProgress(((i + 1) / totalImages) * 100)
      
      // Update image status
      setUploadedImages(prev => 
        prev.map((img, index) => 
          index === i ? { ...img, status: "uploaded" } : img
        )
      )
    }

    // Mark all as uploaded
    const uploadedImagesData = uploadedImages.map(img => ({
      ...img,
      status: "uploaded" as const
    }))

    onImageUpload(uploadedImagesData)
    setIsUploading(false)
    
    // Clear after successful upload
    setTimeout(() => {
      setUploadedImages([])
      setUploadProgress(0)
    }, 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "uploaded":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "analyzed":
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "uploaded":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "analyzed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileImage className="h-5 w-5 text-primary" />
          Safety Image Upload
        </CardTitle>
        <CardDescription>
          Upload images of safety equipment, evacuation routes, and emergency procedures for AI analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Area */}
        <div
          className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-muted-foreground/50 transition-colors cursor-pointer"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-lg font-medium">Upload Safety Images</p>
              <p className="text-muted-foreground">
                Drag and drop images here, or click to select files
              </p>
            </div>
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="sm">
                <Camera className="mr-2 h-4 w-4" />
                Take Photo
              </Button>
              <Button variant="outline" size="sm">
                <Upload className="mr-2 h-4 w-4" />
                Browse Files
              </Button>
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileInput}
          className="hidden"
        />

        {/* Uploaded Images */}
        {uploadedImages.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Uploaded Images ({uploadedImages.length})
            </h4>
            
            <div className="space-y-3">
              {uploadedImages.map((image) => (
                <Card key={image.id} className="p-4">
                  <div className="flex gap-4">
                    {/* Image Preview */}
                    <div className="flex-shrink-0">
                      <img
                        src={image.preview}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-lg border"
                      />
                    </div>

                    {/* Image Details */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <h5 className="font-medium text-sm truncate">{image.file.name}</h5>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(image.status)}
                          <Badge className={getStatusColor(image.status)}>
                            {image.status}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeImage(image.id)}
                            className="h-6 w-6 p-0"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-xs">Category</Label>
                          <select
                            value={image.category}
                            onChange={(e) => updateImageDetails(image.id, 'category', e.target.value)}
                            className="w-full mt-1 p-1 text-xs border rounded"
                          >
                            {categories.map((cat) => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <Label className="text-xs">Location</Label>
                          <Input
                            placeholder="e.g., Building A, Floor 2"
                            value={image.location}
                            onChange={(e) => updateImageDetails(image.id, 'location', e.target.value)}
                            className="mt-1 text-xs h-8"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs">Description</Label>
                        <Textarea
                          placeholder="Describe what's shown in this image..."
                          value={image.description}
                          onChange={(e) => updateImageDetails(image.id, 'description', e.target.value)}
                          className="mt-1 text-xs"
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Uploading to Administration...</span>
                  <span className="text-sm text-muted-foreground">{Math.round(uploadProgress)}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            {/* Upload Button */}
            <Button 
              onClick={handleUploadToAdmin}
              disabled={isUploading || uploadedImages.some(img => !img.description || !img.location)}
              className="w-full"
              size="lg"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Uploading to Administration...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Send to Administration for AI Analysis
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Images will be analyzed by AI and feedback will be provided to improve safety measures
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}