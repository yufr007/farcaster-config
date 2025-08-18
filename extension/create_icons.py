#!/usr/bin/env python3
"""
Quick icon generator for OnchainTipJar extension
Creates 16x16, 48x48, and 128x128 PNG icons from SVG
"""

from PIL import Image, ImageDraw
import os

def create_icon(size, filename):
    """Create a simple tip jar icon"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Colors
    blue = (37, 99, 235, 255)  # Base blue
    gold = (245, 158, 11, 255)  # Gold for coins
    white = (255, 255, 255, 255)
    gray = (100, 116, 139, 255)
    
    # Scale everything based on size
    scale = size / 128
    
    # Background circle
    margin = int(4 * scale)
    draw.ellipse([margin, margin, size-margin, size-margin], fill=blue)
    
    # Tip jar body
    jar_width = int(58 * scale)
    jar_height = int(45 * scale)
    jar_x = (size - jar_width) // 2
    jar_y = int(45 * scale)
    
    # Jar body (white background)
    draw.rectangle([jar_x, jar_y, jar_x + jar_width, jar_y + jar_height], 
                   fill=(255, 255, 255, 200), outline=gray)
    
    # Jar lid
    lid_width = int(64 * scale)
    lid_height = int(16 * scale)
    lid_x = (size - lid_width) // 2
    lid_y = jar_y - int(8 * scale)
    
    draw.ellipse([lid_x, lid_y, lid_x + lid_width, lid_y + lid_height], fill=gray)
    
    # Coins (simplified for small sizes)
    if size >= 48:
        coin_size = max(int(8 * scale), 4)
        # Three coins falling
        coins = [
            (size//2 - int(14 * scale), int(25 * scale)),
            (size//2, int(20 * scale)),
            (size//2 + int(14 * scale), int(28 * scale))
        ]
        
        for x, y in coins:
            draw.ellipse([x-coin_size//2, y-coin_size//2, 
                         x+coin_size//2, y+coin_size//2], fill=gold)
    
    # Save the image
    img.save(filename, 'PNG')
    print(f"Created {filename} ({size}x{size})")

def main():
    """Create all required icon sizes"""
    icons_dir = "extension/icons"
    
    # Ensure directory exists
    os.makedirs(icons_dir, exist_ok=True)
    
    # Create icons
    create_icon(16, f"{icons_dir}/icon16.png")
    create_icon(48, f"{icons_dir}/icon48.png") 
    create_icon(128, f"{icons_dir}/icon128.png")
    
    print("✅ All extension icons created successfully!")
    print("📦 Ready for packaging!")

if __name__ == "__main__":
    main()
