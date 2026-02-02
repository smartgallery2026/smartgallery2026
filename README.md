# Kenyan Projects Gallery

A beautiful, modern photo gallery showcasing Kenyan community projects with 174+ photos and videos.

## Features

- 🎨 **Stunning Design**: Modern, responsive layout with smooth animations
- 🔍 **Search & Filter**: Filter by Recent, HDR, or search by filename
- 🖼️ **Lightbox Viewer**: Full-screen image viewing with keyboard navigation
- ✏️ **Selection Mode**: Select multiple images to delete duplicates
- 🗑️ **Delete Functionality**: Generate deletion scripts to remove selected files
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast Loading**: Optimized performance with lazy loading
- 🎥 **Video Support**: Displays both images and videos seamlessly

## Getting Started

### Option 1: Using Python HTTP Server (Recommended)

1. Open a terminal in this directory
2. Run: `python3 -m http.server 8000`
3. Open your browser and go to: `http://localhost:8000`

### Option 2: Using Node.js HTTP Server

1. Install http-server: `npm install -g http-server`
2. Run: `http-server -p 8000`
3. Open your browser and go to: `http://localhost:8000`

### Option 3: Using PHP Server

1. Run: `php -S localhost:8000`
2. Open your browser and go to: `http://localhost:8000`

## File Structure

```
GALLERY/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Gallery functionality
├── images.json         # Image metadata (auto-generated)
├── image_list.txt      # Raw file list (auto-generated)
└── Fridah_sPhotos/     # Photo directory (174 files)
```

## Usage

### Viewing Photos
- **Filter Photos**: Click the filter buttons (All Photos, Recent, HDR)
- **Search**: Type in the search box to find specific photos
- **View Full Size**: Click any photo to open in lightbox
- **Navigate**: Use arrow keys or click prev/next buttons in lightbox
- **Close**: Press ESC or click the X button to close lightbox

### Deleting Duplicates
1. **Enable Selection Mode**: Click the "Select Mode" button in the gallery header
2. **Select Images**: Click on images (or checkboxes) to select them for deletion
3. **Bulk Selection**: Use "Select All" or "Deselect All" buttons
4. **Delete**: Click "Delete Selected" button
5. **Run Script**: A `delete_files.sh` script will be downloaded - review it and run:
   ```bash
   chmod +x delete_files.sh
   ./delete_files.sh
   ```
   The script will delete the selected files and automatically update `images.json`

## Projects Featured

The gallery includes information about various community projects:
- Promoting Sustainable Beekeeping in Rwanda
- Ethical Beekeeping & Sustainable Public-Private Partnerships
- E&E Green Farms
- Rural Farmers Hub
- And more...

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Notes

- The gallery requires a web server to function properly (due to CORS restrictions)
- Images are loaded from the `Fridah_sPhotos/` directory
- The `images.json` file is auto-generated and contains metadata about all photos

Enjoy exploring the gallery! 📸
