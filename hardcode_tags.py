#!/usr/bin/env python3
"""
Script to hardcode tags from images.json
Run this after tagging photos in the gallery to permanently save tags.
"""

import json
import os

def hardcode_tags():
    json_file = 'images.json'
    
    if not os.path.exists(json_file):
        print(f"Error: {json_file} not found!")
        return
    
    # Read current images.json
    with open(json_file, 'r') as f:
        images = json.load(f)
    
    # Ensure all images have tags field
    updated = False
    for img in images:
        if 'tags' not in img:
            img['tags'] = []
            updated = True
    
    # Write back with proper formatting
    with open(json_file, 'w') as f:
        json.dump(images, f, indent=2)
    
    tagged_count = sum(1 for img in images if img.get('tags', []))
    total_count = len(images)
    
    print(f"✓ Hardcoded tags for {total_count} images")
    print(f"  - {tagged_count} images have tags")
    print(f"  - {total_count - tagged_count} images have no tags")
    print(f"\nTags saved to {json_file}")

if __name__ == '__main__':
    hardcode_tags()
