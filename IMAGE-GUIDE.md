# Image Management Guide

## Where Images Appear on the Website

### 1. **Hero Section** (Homepage top banner)
- **Location**: Homepage hero section background
- **Admin Panel**: Admin → Site Content → "Hero Section Images"
- **Upload**: Click "Upload Image" under Hero Background Image
- **Display**: Shows behind the hero text with blue overlay
- **Recommended Size**: 1920x800px or larger

### 2. **Staff Profile Photos**
- **Location**: Staff directory, homepage team section
- **Admin Panel**: Admin → Staff → Add/Edit Staff Member
- **Upload**: Profile Photo section in staff form
- **Display**: Circular cropped profile picture
- **Recommended Size**: 400x400px (square)

### 3. **Announcement Posters**
- **Location**: Announcements list, homepage featured announcements
- **Admin Panel**: Admin → Announcements → New/Edit Announcement
- **Upload**: Poster/Banner Image section
- **Display**: Card header image (16:9 aspect ratio)
- **Recommended Size**: 800x450px

### 4. **Activity Photos**
- **Location**: Activities gallery, homepage activities section
- **Admin Panel**: Admin → Activities → New/Edit Activity
- **Upload**: Activity Photo section
- **Display**: Full card image with hover zoom effect
- **Recommended Size**: 800x600px

## How to Upload Images

### Step-by-Step:
1. **Login to Admin Panel** → `/login`
2. **Navigate** to the relevant section (Staff, Announcements, or Activities)
3. **Click "Add New"** or **Edit** existing item
4. **Find the Image Upload section** at the top of the form
5. **Click "Upload Image"** button
6. **Select image file** from your computer
7. **Wait for upload** (progress indicator shows)
8. **Preview appears** showing uploaded image
9. **Click "Create" or "Update"** to save

### Supported Formats:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- GIF (.gif)

### File Size Limit:
- Maximum 5MB per image

## Image Storage

All images are stored on **Vercel Blob** (CDN):
- Automatic optimization and compression
- Global CDN delivery (fast loading worldwide)
- Public URLs returned after upload
- Old images automatically deleted when replaced

## Setting Up Hero Image

1. Go to **Admin Panel → Site Content**
2. Scroll to **"Hero Section Images"** section
3. Click **"Upload Image"** under Hero Background Image
4. Select your school's hero/banner photo
5. The image will automatically save and appear on the homepage
6. Homepage will show image with blue overlay for text readability

## Best Practices

### Hero Image:
- Use high-quality school photo or campus image
- Ensure text is readable over the image (blue overlay helps)
- Avoid busy patterns that distract from text
- Recommended: School building, students in action, or campus landscape

### Staff Photos:
- Professional headshots
- Consistent background/lighting
- Square aspect ratio (1:1)
- Clear face visible

### Announcement Posters:
- Event-specific graphics or photos
- Include text overlay in image if needed
- 16:9 aspect ratio works best
- High contrast for visibility

### Activity Photos:
- Action shots from events
- Group photos
- Showcase school activities
- Horizontal orientation preferred

## Placeholder Images

Until you upload real images, placeholder images are shown:
- Activities use colored placeholders with text
- Staff show initial letters in circles
- Announcements show without images until uploaded

## Troubleshooting

**Image not showing after upload?**
- Refresh the page
- Check if upload completed (no error message)
- Verify image URL in admin panel

**Upload fails?**
- Check file size (must be under 5MB)
- Verify file format (JPEG, PNG, WebP, GIF only)
- Ensure Vercel Blob is configured

**Hero image not appearing?**
- Go to Site Content → Hero Section Images
- Upload a hero background image
- Save changes
- Refresh homepage
