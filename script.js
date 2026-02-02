// Gallery data and state
let allImages = [];
let currentImageIndex = 0;
let selectedImages = new Set();
let isSelectionMode = false;
let currentTagFilter = null;
let currentEditingImage = null;
let imageObserver = null;
let isCollageMode = false;
const photosPath = 'Fridah_sPhotos/';
const availableTags = ['safari visit', 'community visit', 'visiting dr. jan low', 'wowzi', 'hackathon', 'usiu', 'un', 'olesamara', 'nairobi stock exchange'];

// Performance: Intersection Observer for lazy loading
function initImageObserver() {
    if ('IntersectionObserver' in window) {
        imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        }, {
            rootMargin: '50px'
        });
    }
}

// Initialize gallery
document.addEventListener('DOMContentLoaded', () => {
    initImageObserver();
    loadImages();
    setupEventListeners();
});

// Load all images from the JSON file or fallback to direct loading
async function loadImages() {
    const loadingEl = document.getElementById('loading');
    const galleryGrid = document.getElementById('galleryGrid');
    
    loadingEl.classList.add('show');
    
    try {
        // Try to fetch the images list from JSON file
        let imageData;
        try {
            const response = await fetch('images.json');
            if (!response.ok) {
                throw new Error('Failed to load images.json');
            }
            imageData = await response.json();
        } catch (fetchError) {
            // Fallback: try to load images directly by attempting to access known files
            console.warn('Could not load images.json, trying direct file access...');
            imageData = await loadImagesDirectly();
        }
        
        // Add index and ensure tags array exists for each image
        allImages = imageData.map((img, index) => ({
            ...img,
            index,
            tags: img.tags || []
        }));
        
        renderGallery(allImages);
        updatePhotoCount(allImages.length);
        
    } catch (error) {
        console.error('Error loading images:', error);
        galleryGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: #8b0000;">Error loading photos. Please serve this page from a web server (e.g., python -m http.server) for best results.</p>';
    } finally {
        loadingEl.classList.remove('show');
    }
}

// Fallback function to load images directly (when JSON is not available)
async function loadImagesDirectly() {
    // Read from the image_list.txt if available, or use a hardcoded list
    const knownFiles = [
        '5b3f63db-f959-4902-a469-1b768eac45af.jpg', '60736c4a-9c68-445a-81f1-f545fdc2082c.jpg',
        '7055cbbe-96b2-47b1-9d89-ff6bb1fe3f66.jpg', 'fd16c25b-d399-48c0-920e-436e9ef91f68.jpg',
        'IMG_0008.JPG', 'IMG_0010.JPG', 'IMG_0011.JPG', 'IMG_0012.JPG',
        'IMG_0025(1).JPG', 'IMG_0025.JPG', 'IMG_0026(1).JPG', 'IMG_0026.JPG',
        'IMG_0031(1).JPG', 'IMG_0031.JPG', 'IMG_0033(1).JPG', 'IMG_0033(2).JPG', 'IMG_0033.JPG',
        'IMG_2772.JPG', 'IMG_2776.JPG', 'IMG_5215.HEIC', 'IMG_5339.HEIC', 'IMG_5348.HEIC',
        'IMG_5354.HEIC', 'IMG_5355.HEIC', 'IMG_5356.HEIC', 'IMG_5358.HEIC', 'IMG_5359.HEIC',
        'IMG_5360.HEIC', 'IMG_5361.HEIC', 'IMG_5362.HEIC', 'IMG_5363.MOV', 'IMG_5373.HEIC',
        'IMG_5374.HEIC', 'IMG_8987.JPG', 'IMG_8988.JPG', 'IMG_8989.JPG', 'IMG_8991.JPG',
        'IMG_9983.JPG', 'IMG_9985.JPG', 'IMG_9994.JPG'
    ];
    
    // Add 2026 files
    const dates2026 = [
        'IMG_20260105_183333027.jpg', 'IMG_20260105_183418937_HDR.jpg',
        'IMG_20260106_103600133_HDR.jpg', 'IMG_20260106_104951836_HDR.jpg', 'IMG_20260106_105911489.jpg',
        'IMG_20260106_132231191.jpg', 'IMG_20260106_140855361_HDR.jpg', 'IMG_20260106_154024329.jpg',
        'IMG_20260106_154034773.jpg', 'IMG_20260106_154935219.jpg', 'IMG_20260106_154940169_HDR.jpg',
        'IMG_20260106_155555398.jpg', 'IMG_20260107_102135526_HDR.jpg', 'IMG_20260107_110728752_MP.jpg',
        'IMG_20260107_122705389_HDR.jpg', 'IMG_20260107_122706493_HDR.jpg', 'IMG_20260107_122707991_HDR.jpg',
        'IMG_20260107_122712636_HDR.jpg', 'IMG_20260107_122713755_HDR.jpg', 'IMG_20260107_122757297_HDR.jpg',
        'IMG_20260107_122758939_HDR.jpg', 'IMG_20260107_122800213_HDR.jpg', 'IMG_20260107_122801292_HDR.jpg',
        'IMG_20260107_123356363_HDR.jpg', 'IMG_20260107_124126234.jpg', 'IMG_20260107_124131393.jpg',
        'IMG_20260107_124133808.jpg', 'IMG_20260107_124217091_HDR.jpg', 'IMG_20260107_124315374.jpg',
        'IMG_20260107_124316107.jpg', 'IMG_20260107_124440101_HDR.jpg', 'IMG_20260107_124447594_HDR.jpg',
        'IMG_20260107_124456231.jpg', 'IMG_20260107_124505021.jpg', 'IMG_20260107_124747002_HDR.jpg',
        'IMG_20260107_142805196_HDR.jpg', 'IMG_20260107_163805452_MP.jpg', 'IMG_20260107_163816240_MP.jpg',
        'IMG_20260107_163818873_MP.jpg', 'IMG_20260107_173741708.jpg', 'IMG_20260107_190914175.jpg',
        'IMG_20260108_080452153_MP.jpg', 'IMG_20260108_090237782_MP.jpg', 'IMG_20260108_091939400_MP.jpg',
        'IMG_20260108_094822232.jpg', 'IMG_20260108_094829136_MP.jpg', 'IMG_20260108_094836194.jpg',
        'IMG_20260108_110242176_MP.jpg', 'IMG_20260108_171348647_MP.jpg', 'IMG_20260108_171403812_MP.jpg',
        'IMG_20260108_185605661.jpg', 'IMG_20260108_190404284.jpg', 'IMG_20260108_190416974.jpg',
        'IMG_20260108_190424081.jpg', 'IMG_20260108_192150391.jpg', 'IMG_20260108_192159739.jpg',
        'IMG_20260108_192206413.jpg', 'IMG_20260108_195709349.jpg', 'IMG_20260108_211122740.jpg',
        'IMG_20260108_211426883_BURST000_COVER.jpg', 'IMG_20260108_211432090_BURST000_COVER.jpg',
        'IMG_20260110_070159502_MP.jpg', 'IMG_20260110_103932466.jpg', 'IMG_20260110_104004667.jpg',
        'IMG_20260110_105614734.jpg', 'IMG_20260110_105621948.jpg', 'IMG_20260110_105629992.jpg',
        'IMG_20260110_194022262.jpg', 'IMG_20260110_194040251.jpg', 'IMG_20260110_211846053_HDR.jpg',
        'IMG_20260111_085503609_HDR.jpg', 'IMG_20260111_085507265_HDR.jpg', 'IMG_20260111_090318291.jpg',
        'IMG_20260111_090325196.jpg', 'IMG_20260111_094011577.jpg', 'IMG_20260111_094016413.jpg',
        'IMG_20260111_094604500.jpg', 'IMG_20260111_094622876.jpg', 'IMG_20260111_094638588.jpg',
        'IMG_20260111_094647442.jpg', 'IMG_20260111_094654047.jpg', 'IMG_20260111_094726854.jpg',
        'IMG_20260111_094807023_MP.jpg', 'IMG_20260111_094834804.jpg', 'IMG_20260111_094852484.jpg',
        'IMG_20260111_094904575.jpg', 'IMG_20260111_094908498.jpg', 'IMG_20260111_094935216.jpg',
        'IMG_20260111_094947679.jpg', 'IMG_20260111_095054430.jpg', 'IMG_20260111_095112099.jpg',
        'IMG_20260111_095220176.jpg', 'IMG_20260111_111503489.jpg', 'IMG_20260111_112413613.jpg',
        'IMG_20260111_113121640.jpg', 'IMG_20260111_114732949.jpg', 'IMG_20260111_120556076.jpg',
        'IMG_20260111_130809391.jpg', 'IMG_20260111_134715252.jpg', 'IMG_20260111_134741727.jpg',
        'IMG_20260111_143651336.jpg', 'IMG_20260111_143726068.jpg', 'IMG_20260111_145749416.jpg',
        'IMG_20260111_145759232.jpg', 'IMG_20260111_145800845.jpg', 'IMG_20260111_170924257.jpg',
        'IMG_20260111_170929586.jpg', 'IMG_20260112_072620222_MP.jpg', 'IMG_20260112_140637713_HDR.jpg',
        'IMG_20260112_140642910_HDR.jpg', 'IMG_20260113_110150649_HDR.jpg', 'IMG_20260113_110226406.jpg',
        'IMG_20260113_110242949_HDR.jpg', 'IMG_20260113_110913510_HDR.jpg', 'IMG_20260113_111224989_HDR.jpg',
        'IMG_20260113_201248982_MP.jpg', 'IMG_20260114_185254730_MP.jpg', 'IMG_20260114_185317363_MP.jpg',
        'IMG_20260115_160347403.jpg', 'IMG_20260116_112800798_HDR.jpg', 'IMG_20260116_130014057_HDR.jpg',
        'IMG_20260116_130028164_HDR.jpg', 'IMG_20260116_130040445_HDR.jpg', 'IMG_20260116_135849194_MP.jpg',
        'IMG_20260116_135900085_MP.jpg', 'IMG_20260117_070659599_HDR.jpg', 'IMG_20260117_070709422_HDR.jpg',
        'IMG_20260117_070723747_HDR.jpg', 'IMG_20260117_070828946.jpg', 'IMG_20260117_070913239_HDR.jpg',
        'IMG_20260117_122335881_HDR.jpg', 'VID_20260111_094735155.mp4', 'VID_20260113_113332738.mp4',
        'VID_20260113_113401483.mp4'
    ];
    
    const allFiles = [...knownFiles, ...dates2026];
    
    return allFiles.map(filename => ({
        filename,
        path: photosPath + filename,
        isVideo: filename.toLowerCase().endsWith('.mov') || filename.toLowerCase().endsWith('.mp4'),
        isHDR: filename.toUpperCase().includes('HDR'),
        isRecent: filename.includes('2026')
    }));
}

// Render gallery grid
function renderGallery(images) {
    const galleryGrid = document.getElementById('galleryGrid');
    
    if (images.length === 0) {
        galleryGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: #8b0000; grid-column: 1 / -1;">No photos found matching your criteria.</p>';
        return;
    }
    
    galleryGrid.innerHTML = images.map((image, index) => {
        const displayName = image.filename.replace(/\.[^/.]+$/, '').replace(/_/g, ' ');
        
        if (image.isVideo) {
            return `
                <div class="gallery-item" data-index="${index}" data-filename="${image.filename}">
                    <video src="${image.path}" preload="metadata" muted>
                        Your browser does not support the video tag.
                    </video>
                    <div class="gallery-item-title">${displayName}</div>
                </div>
            `;
        } else {
            return `
                <div class="gallery-item" data-index="${index}" data-filename="${image.filename}">
                    <img data-src="${image.path}" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22210%22%3E%3Crect fill=%22%23141414%22 width=%22280%22 height=%22210%22/%3E%3C/svg%3E" alt="${displayName}" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23141414%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22%23808080%22 font-family=%22sans-serif%22 font-size=%2214%22 dy=%2210.5%22 font-weight=%22400%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22%3EImage not found%3C/text%3E%3C/svg%3E'">
                    <div class="gallery-item-title">${displayName}</div>
                </div>
            `;
        }
    }).join('');
    
    // Add event listeners with performance optimization
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        // Clicking opens lightbox
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            openLightbox(index, images);
        });
        
        // Lazy load images
        if (imageObserver) {
            const img = item.querySelector('img[data-src]');
            if (img) {
                imageObserver.observe(img);
            }
        }
    });
}

// Toggle selection mode
function toggleSelectionMode() {
    isSelectionMode = !isSelectionMode;
    const selectModeBtn = document.getElementById('selectModeBtn');
    const selectionToolbar = document.getElementById('selectionToolbar');
    
    if (isSelectionMode) {
        selectModeBtn.innerHTML = '<span class="btn-icon">Active</span>';
        selectModeBtn.classList.add('active');
        selectionToolbar.classList.add('show');
        selectedImages.clear();
        updateSelectionUI();
    } else {
        selectModeBtn.innerHTML = '<span class="btn-icon">Select</span>';
        selectModeBtn.classList.remove('active');
        selectionToolbar.classList.remove('show');
        selectedImages.clear();
    }
    
    // Re-render gallery to show/hide checkboxes
    const activeFilter = document.querySelector('.nav-btn.active').dataset.filter;
    filterGallery(activeFilter);
}

// Toggle image selection
function toggleImageSelection(filename, isSelected) {
    if (isSelected) {
        selectedImages.add(filename);
    } else {
        selectedImages.delete(filename);
    }
    updateSelectionUI();
    updateGallerySelection();
}

// Update selection UI
function updateSelectionUI() {
    const selectedCount = document.getElementById('selectedCount');
    const deleteBtn = document.getElementById('deleteBtn');
    
    selectedCount.textContent = selectedImages.size;
    deleteBtn.disabled = selectedImages.size === 0;
    deleteBtn.style.opacity = selectedImages.size === 0 ? '0.5' : '1';
}

// Update gallery selection visual state
function updateGallerySelection() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        const filename = item.dataset.filename;
        if (selectedImages.has(filename)) {
            item.classList.add('selected');
        } else {
            item.classList.remove('selected');
        }
    });
}

// Select all visible images
function selectAll() {
    const visibleImages = getCurrentFilteredImages();
    visibleImages.forEach(img => {
        selectedImages.add(img.filename);
    });
    updateSelectionUI();
    renderGallery(visibleImages);
}

// Deselect all
function deselectAll() {
    selectedImages.clear();
    updateSelectionUI();
    const visibleImages = getCurrentFilteredImages();
    renderGallery(visibleImages);
}

// Delete selected images
function deleteSelectedImages() {
    if (selectedImages.size === 0) {
        alert('No images selected');
        return;
    }
    
    const filesToDelete = Array.from(selectedImages);
    const fileList = filesToDelete.slice(0, 5).join('\n') + (filesToDelete.length > 5 ? `\n... and ${filesToDelete.length - 5} more` : '');
    const confirmMessage = `Are you sure you want to delete ${selectedImages.size} image(s)?\n\nFiles to delete:\n${fileList}\n\nThis action cannot be undone.`;
    
    if (!confirm(confirmMessage)) {
        return;
    }
    
    // Generate deletion script
    generateDeletionScript(filesToDelete);
    
    // Remove from allImages
    allImages = allImages.filter(img => !selectedImages.has(img.filename));
    
    // Clear selection and update UI
    selectedImages.clear();
    updateSelectionUI();
    
    // Re-render gallery
    const activeFilter = document.querySelector('.nav-btn.active').dataset.filter;
    filterGallery(activeFilter);
    updatePhotoCount(allImages.length);
    
    alert(`Generated deletion script for ${filesToDelete.length} image(s).\n\nPlease review delete_files.sh before running it.`);
}

// Generate deletion script
function generateDeletionScript(filesToDelete) {
    const scriptContent = `#!/bin/bash
# Deletion script generated on ${new Date().toLocaleString()}
# This script will delete ${filesToDelete.length} file(s)
# Review the files below before running this script

echo "Deleting ${filesToDelete.length} file(s)..."

${filesToDelete.map(filename => `rm -f "${photosPath}${filename}"`).join('\n')}

echo "Deletion complete!"
echo "Updating image list..."
find ${photosPath} -type f \\( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.heic" -o -iname "*.mov" -o -iname "*.mp4" \\) | sort > image_list.txt
python3 -c "
import json
import os

files = []
with open('image_list.txt', 'r') as f:
    for line in f:
        line = line.strip()
        if line:
            filename = line.replace('${photosPath}', '')
            files.append({
                'filename': filename,
                'path': line,
                'isVideo': filename.lower().endswith(('.mov', '.mp4')),
                'isHDR': 'HDR' in filename.upper(),
                'isRecent': '2026' in filename
            })

with open('images.json', 'w') as f:
    json.dump(files, f, indent=2)

print(f'Updated images.json with {len(files)} files')
"
`;
    
    // Create blob and download
    const blob = new Blob([scriptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'delete_files.sh';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Open tag editor from lightbox
function openTagEditor() {
    const filteredImages = getCurrentFilteredImages();
    const image = filteredImages[currentImageIndex];
    openTagEditorForImage(image);
}

// Open tag editor from gallery
function openTagEditorFromGallery(index, images) {
    const image = images[index];
    openTagEditorForImage(image);
}

// Open tag editor for a specific image
function openTagEditorForImage(image) {
    currentEditingImage = image;
    
    const modal = document.getElementById('tagEditorModal');
    const filenameEl = document.getElementById('tagEditorFilename');
    const checkboxes = document.querySelectorAll('.tag-option input[type="checkbox"]');
    
    filenameEl.textContent = image.filename;
    
    // Set checkboxes based on current tags
    checkboxes.forEach(checkbox => {
        checkbox.checked = image.tags && image.tags.includes(checkbox.value);
    });
    
    modal.classList.add('show');
}

// Close tag editor
function closeTagEditor() {
    const modal = document.getElementById('tagEditorModal');
    modal.classList.remove('show');
    currentEditingImage = null;
}

// Save tags
function saveTags() {
    if (!currentEditingImage) return;
    
    const checkboxes = document.querySelectorAll('.tag-option input[type="checkbox"]');
    const selectedTags = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    // Update image in allImages
    const imageIndex = allImages.findIndex(img => img.filename === currentEditingImage.filename);
    if (imageIndex !== -1) {
        allImages[imageIndex].tags = selectedTags;
    }
    
    // Update currentEditingImage
    currentEditingImage.tags = selectedTags;
    
    // Save to JSON file
    saveTagsToJSON();
    
    // Update lightbox display
    const lightboxTags = document.getElementById('lightboxTags');
    if (selectedTags.length > 0) {
        lightboxTags.innerHTML = selectedTags.map(tag => 
            `<span class="lightbox-tag">${getTagDisplayName(tag)}</span>`
        ).join('');
    } else {
        lightboxTags.innerHTML = '<span class="lightbox-tag" style="opacity: 0.5;">No tags</span>';
    }
    
    // Re-render gallery to show updated tags
    const activeFilter = document.querySelector('.nav-btn.active').dataset.filter;
    filterGallery(activeFilter);
    
    closeTagEditor();
}

// Save tags to JSON file (downloads file)
async function saveTagsToJSON() {
    try {
        // Create updated JSON data
        const jsonData = allImages.map(img => ({
            filename: img.filename,
            path: img.path,
            isVideo: img.isVideo,
            isHDR: img.isHDR,
            isRecent: img.isRecent,
            tags: img.tags || []
        }));
        
        // Create blob and download
        const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'images.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        console.log('Tags saved! Please replace images.json with the downloaded file.');
    } catch (error) {
        console.error('Error saving tags:', error);
        alert('Error saving tags. Please check the console.');
    }
}

// Hardcode tags to images.json file
async function hardcodeTagsToFile() {
    try {
        // Create updated JSON data
        const jsonData = allImages.map(img => ({
            filename: img.filename,
            path: img.path,
            isVideo: img.isVideo,
            isHDR: img.isHDR,
            isRecent: img.isRecent,
            tags: img.tags || []
        }));
        
        // Download the updated file
        const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'images.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Show instructions
        const galleryPath = window.location.pathname.replace('index.html', '').replace(/\/$/, '') || '.';
        alert('Tags file downloaded.\n\n' +
              'To hardcode tags, run this command in terminal:\n\n' +
              `cd ${galleryPath}\n` +
              'python3 hardcode_tags.py\n\n' +
              'Or manually replace images.json with the downloaded file.\n' +
              'Then refresh the gallery page.');
    } catch (error) {
        console.error('Error hardcoding tags:', error);
        alert('Error hardcoding tags. Please check the console.');
    }
}

// Filter by tag
function filterByTag(tag) {
    currentTagFilter = currentTagFilter === tag ? null : tag;
    
    // Update tag filter buttons
    document.querySelectorAll('.tag-btn').forEach(btn => {
        if (btn.dataset.tag === tag) {
            btn.classList.toggle('active', currentTagFilter === tag);
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Apply filters
    const activeFilter = document.querySelector('.nav-btn.active').dataset.filter;
    filterGallery(activeFilter);
}

// Setup event listeners
function setupEventListeners() {
    // Selection mode disabled - removed event listeners
    
    // Tag editor
    document.getElementById('tagEditorClose').addEventListener('click', closeTagEditor);
    document.getElementById('cancelTagsBtn').addEventListener('click', closeTagEditor);
    document.getElementById('saveTagsBtn').addEventListener('click', saveTags);
    document.getElementById('hardcodeTagsBtn').addEventListener('click', hardcodeTagsToFile);
    
    // Tag filters
    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterByTag(btn.dataset.tag);
            // Update collage if in collage mode
            if (isCollageMode) {
                renderCollage();
            }
        });
    });
    
    // Filter buttons and Collage button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.id === 'collageBtn') {
                toggleCollageMode();
            } else {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                isCollageMode = false;
                document.getElementById('galleryGrid').style.display = 'grid';
                document.getElementById('collageContainer').style.display = 'none';
                
                const filter = btn.dataset.filter;
                filterGallery(filter);
            }
        });
    });
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchGallery(e.target.value);
    });
    
    // Lightbox controls
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('show')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });
    
    // Close lightbox on background click
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
    
    // Close tag editor on background click
    document.getElementById('tagEditorModal').addEventListener('click', (e) => {
        if (e.target.id === 'tagEditorModal') {
            closeTagEditor();
        }
    });
}

// Toggle collage mode
function toggleCollageMode() {
    isCollageMode = !isCollageMode;
    const collageBtn = document.getElementById('collageBtn');
    const galleryGrid = document.getElementById('galleryGrid');
    const collageContainer = document.getElementById('collageContainer');
    
    // Update filter buttons
    document.querySelectorAll('.nav-btn[data-filter]').forEach(b => b.classList.remove('active'));
    
    if (isCollageMode) {
        collageBtn.classList.add('active');
        galleryGrid.style.display = 'none';
        collageContainer.style.display = 'block';
        renderCollage();
    } else {
        collageBtn.classList.remove('active');
        galleryGrid.style.display = 'grid';
        collageContainer.style.display = 'none';
    }
}

// Render collage view
function renderCollage() {
    const collageContainer = document.getElementById('collageContainer');
    let filtered = allImages;
    
    // Apply tag filter if active
    if (currentTagFilter) {
        filtered = filtered.filter(img => 
            img.tags && img.tags.includes(currentTagFilter)
        );
    }
    
    // Limit to 20 images for collage
    const collageImages = filtered.slice(0, 20);
    
    if (collageImages.length === 0) {
        collageContainer.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-secondary);">No images to display in collage.</p>';
        return;
    }
    
    // Create collage layout
    const collageHtml = collageImages.map((image, index) => {
        const displayName = image.filename.replace(/\.[^/.]+$/, '').replace(/_/g, ' ');
        const sizeClass = index % 7 === 0 ? 'collage-large' : index % 3 === 0 ? 'collage-medium' : 'collage-small';
        
        if (image.isVideo) {
            return `
                <div class="collage-item ${sizeClass}" data-index="${index}">
                    <video src="${image.path}" preload="metadata" muted>
                        Your browser does not support the video tag.
                    </video>
                    <div class="collage-overlay">
                        <span class="collage-title">${displayName}</span>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="collage-item ${sizeClass}" data-index="${index}">
                    <img src="${image.path}" alt="${displayName}" loading="lazy">
                    <div class="collage-overlay">
                        <span class="collage-title">${displayName}</span>
                    </div>
                </div>
            `;
        }
    }).join('');
    
    collageContainer.innerHTML = collageHtml;
    
    // Add click handlers
    document.querySelectorAll('.collage-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            const filteredImages = currentTagFilter 
                ? allImages.filter(img => img.tags && img.tags.includes(currentTagFilter))
                : allImages;
            const actualIndex = allImages.findIndex(img => img.filename === filteredImages[index].filename);
            if (actualIndex !== -1) {
                openLightbox(actualIndex, allImages);
            }
        });
    });
}

// Filter gallery
function filterGallery(filter) {
    let filtered = allImages;
    
    // Apply type filter
    switch(filter) {
        case 'recent':
            filtered = allImages.filter(img => img.isRecent);
            break;
        case 'hdr':
            filtered = allImages.filter(img => img.isHDR);
            break;
        case 'all':
        default:
            filtered = allImages;
    }
    
    // Apply tag filter if active
    if (currentTagFilter) {
        filtered = filtered.filter(img => 
            img.tags && img.tags.includes(currentTagFilter)
        );
    }
    
    renderGallery(filtered);
    updatePhotoCount(filtered.length);
}

// Search gallery
function searchGallery(query) {
    if (!query.trim()) {
        const activeFilter = document.querySelector('.nav-btn.active')?.dataset.filter || 'all';
        filterGallery(activeFilter);
        return;
    }
    
    const searchTerm = query.toLowerCase();
    let filtered = allImages.filter(img => 
        img.filename.toLowerCase().includes(searchTerm) ||
        img.filename.toLowerCase().replace(/\.[^/.]+$/, '').includes(searchTerm)
    );
    
    // Apply tag filter if active
    if (currentTagFilter) {
        filtered = filtered.filter(img => 
            img.tags && img.tags.includes(currentTagFilter)
        );
    }
    
    renderGallery(filtered);
    updatePhotoCount(filtered.length);
}

// Update photo count
function updatePhotoCount(count) {
    // Photo count removed
}

// Get tag display name with emoji
function getTagDisplayName(tag) {
    const tagMap = {
        'safari visit': 'Safari Visit',
        'community visit': 'Community Visit',
        'visiting dr. jan low': 'Visiting Dr. Jan Low',
        'wowzi': 'Wowzi',
        'hackathon': 'Hackathon',
        'usiu': 'USIU',
        'un': 'UN',
        'olesamara': 'Olesamara',
        'nairobi stock exchange': 'Nairobi Stock Exchange'
    };
    return tagMap[tag.toLowerCase()] || tag;
}

// Open lightbox
function openLightbox(index, images = allImages) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxTags = document.getElementById('lightboxTags');
    
    const image = images[index];
    const displayName = image.filename.replace(/\.[^/.]+$/, '').replace(/_/g, ' ');
    const tags = image.tags || [];
    
    // Handle video vs image
    let imageElement = document.getElementById('lightboxImage');
    if (image.isVideo) {
        if (imageElement && imageElement.tagName === 'IMG') {
            const video = document.createElement('video');
            video.id = 'lightboxImage';
            video.src = image.path;
            video.controls = true;
            video.autoplay = true;
            video.style.cssText = 'max-width: 100%; max-height: 85vh; object-fit: contain; border-radius: 8px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);';
            imageElement.replaceWith(video);
        } else if (imageElement && imageElement.tagName === 'VIDEO') {
            imageElement.src = image.path;
        }
    } else {
        if (imageElement && imageElement.tagName === 'VIDEO') {
            const img = document.createElement('img');
            img.id = 'lightboxImage';
            img.src = image.path;
            img.alt = displayName;
            img.style.cssText = 'max-width: 100%; max-height: 85vh; object-fit: contain; border-radius: 8px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);';
            imageElement.replaceWith(img);
        } else if (imageElement && imageElement.tagName === 'IMG') {
            imageElement.src = image.path;
            imageElement.alt = displayName;
        }
    }
    
    lightboxCaption.textContent = `${displayName} (${index + 1} of ${images.length})`;
    
    // Display tags
    if (tags.length > 0) {
        lightboxTags.innerHTML = tags.map(tag => 
            `<span class="lightbox-tag">${getTagDisplayName(tag)}</span>`
        ).join('');
    } else {
        lightboxTags.innerHTML = '<span style="opacity: 0.7;">No tags</span>';
    }
    
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Update navigation buttons visibility
    updateLightboxNav(images);
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
    
    // Stop video if playing
    const video = document.querySelector('#lightbox video');
    if (video) {
        video.pause();
    }
}

// Navigate lightbox
function navigateLightbox(direction) {
    const filteredImages = getCurrentFilteredImages();
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = filteredImages.length - 1;
    } else if (currentImageIndex >= filteredImages.length) {
        currentImageIndex = 0;
    }
    
    openLightbox(currentImageIndex, filteredImages);
}

// Get currently filtered images based on active filter/search
function getCurrentFilteredImages() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.nav-btn.active').dataset.filter;
    
    let filtered = allImages;
    
    // Apply filter
    switch(activeFilter) {
        case 'recent':
            filtered = allImages.filter(img => img.isRecent);
            break;
        case 'hdr':
            filtered = allImages.filter(img => img.isHDR);
            break;
    }
    
    // Apply search
    if (searchQuery.trim()) {
        filtered = filtered.filter(img => 
            img.filename.toLowerCase().includes(searchQuery) ||
            img.filename.toLowerCase().replace(/\.[^/.]+$/, '').includes(searchQuery)
        );
    }
    
    // Apply tag filter if active
    if (currentTagFilter) {
        filtered = filtered.filter(img => 
            img.tags && img.tags.includes(currentTagFilter)
        );
    }
    
    return filtered;
}

// Update lightbox navigation buttons
function updateLightboxNav(images) {
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    
    prevBtn.style.display = images.length > 1 ? 'flex' : 'none';
    nextBtn.style.display = images.length > 1 ? 'flex' : 'none';
}

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    // Observe all images after rendering
    setTimeout(() => {
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }, 100);
}
