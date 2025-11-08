# Images Setup Guide

This portfolio supports images for projects and certificates. Follow this guide to add your images.

## Folder Structure

Create the following folder structure in your project root:

```
my portfolio/
├── images/
│   ├── projects/
│   │   ├── erp-system.jpg
│   │   ├── smart-parking.jpg
│   │   ├── fleet-management.jpg
│   │   ├── amc-management.jpg
│   │   ├── delivery-note.jpg
│   │   ├── sticker-tracking.jpg
│   │   └── epilepsy-detection.jpg
│   └── certificates/
│       ├── hackathon-certificate.jpg
│       ├── defcon-certificate.jpg
│       └── ai-certificate.jpg
├── index.html
├── styles.css
└── script.js
```

## Image Requirements

### Project Images
- **Location**: `images/projects/`
- **Recommended size**: 1200x800 pixels (or similar 3:2 aspect ratio)
- **Format**: JPG, PNG, or WebP
- **File names** (must match exactly):
  - `erp-system.jpg` - ERP & Project Management System
  - `smart-parking.jpg` - Smart Parking AI System
  - `fleet-management.jpg` - Vehicle Fleet Management
  - `amc-management.jpg` - AMC Management System
  - `delivery-note.jpg` - Delivery Note Software
  - `sticker-tracking.jpg` - Sticker Tracking System
  - `epilepsy-detection.jpg` - Machine Learning for Epilepsy Detection

### Certificate Images
- **Location**: `images/certificates/`
- **Recommended size**: 1200x800 pixels or higher (certificates are usually landscape)
- **Format**: JPG, PNG, or WebP
- **File names** (must match exactly):
  - `hackathon-certificate.jpg` - Tamil Nadu Police Cybersecurity Hackathon
  - `defcon-certificate.jpg` - DEFCON Demo Labs 2025
  - `ai-certificate.jpg` - AI Skills Certificate

## Features

1. **Automatic Placeholders**: If an image is missing, a placeholder icon will be displayed automatically.

2. **Lightbox View**: Click on any project or certificate image to view it in full size in a lightbox modal.

3. **Responsive Design**: All images are automatically optimized for different screen sizes.

4. **Hover Effects**: Images have smooth hover effects for better user experience.

## Tips

- **Optimize Images**: Compress your images before uploading to reduce page load time. Use tools like:
  - [TinyPNG](https://tinypng.com/)
  - [Squoosh](https://squoosh.app/)
  - [ImageOptim](https://imageoptim.com/)

- **Consistent Sizing**: Try to keep all project images the same dimensions for a uniform look.

- **High Quality**: Use high-resolution images (at least 1200px width) for best display quality.

- **File Size**: Keep individual image files under 500KB for faster loading.

## Adding New Images

1. Place your image files in the appropriate folders (`images/projects/` or `images/certificates/`)
2. Use the exact file names listed above
3. Refresh your browser to see the images

## Troubleshooting

- **Images not showing?** 
  - Check that file names match exactly (case-sensitive)
  - Verify the folder structure is correct
  - Check browser console for errors

- **Placeholder showing instead?**
  - The image file might be missing or the path is incorrect
  - Check the file name matches exactly what's in the HTML

- **Images look blurry?**
  - Use higher resolution source images
  - Ensure images are at least 1200px wide

