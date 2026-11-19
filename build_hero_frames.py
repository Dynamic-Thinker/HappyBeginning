import os
import urllib.request
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
import numpy as np
import subprocess

FRAMES_DIR = r"n:\Ausdaure\HappyBeginning\public\frames"
IMAGES_DIR = r"n:\Ausdaure\HappyBeginning\public\images"
os.makedirs(FRAMES_DIR, exist_ok=True)
os.makedirs(IMAGES_DIR, exist_ok=True)

# 1. Download ultra-high-quality dessert hero images (gourmet dessert dripping/pouring, chocolate sphere)
hero_sources = {
    'hero_start.jpg': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=85&fit=crop', # gourmet chocolate drip cake
    'hero_end.jpg': 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=1600&q=85&fit=crop',   # luxury plated dessert with chocolate and caramel
    'choco-waffle.jpg': 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&q=80&fit=crop',
    'berry-crepe.jpg': 'https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80&fit=crop',
    'pistachio-kunafa.jpg': 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&q=80&fit=crop',
}

headers = {'User-Agent': 'Mozilla/5.0'}
for name, url in hero_sources.items():
    dest = os.path.join(IMAGES_DIR, name)
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp, open(dest, 'wb') as f:
            f.write(resp.read())
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Notice downloading {name}: {e}")

# Fallback if download failed
start_path = os.path.join(IMAGES_DIR, 'hero_start.jpg')
end_path = os.path.join(IMAGES_DIR, 'hero_end.jpg')

if not os.path.exists(start_path):
    start_path = os.path.join(IMAGES_DIR, 'lava-cake.jpg')
if not os.path.exists(end_path):
    end_path = os.path.join(IMAGES_DIR, 'tiramisu.jpg')

img_start = Image.open(start_path).convert('RGB')
img_end = Image.open(end_path).convert('RGB')

# Target resolution: 1280x720 for silky smooth 60fps canvas performance
TARGET_W, TARGET_H = 1280, 720

def crop_fit(img, w, h):
    iw, ih = img.size
    aspect_target = w / h
    aspect_img = iw / ih
    if aspect_img > aspect_target:
        # crop horizontally
        new_w = int(ih * aspect_target)
        left = (iw - new_w) // 2
        img = img.crop((left, 0, left + new_w, ih))
    else:
        # crop vertically
        new_h = int(iw / aspect_target)
        top = (ih - new_h) // 2
        img = img.crop((0, top, iw, top + new_h))
    return img.resize((w, h), Image.Resampling.LANCZOS)

base_start = crop_fit(img_start, TARGET_W, TARGET_H)
base_end = crop_fit(img_end, TARGET_W, TARGET_H)

arr_start = np.array(base_start, dtype=np.float32)
arr_end = np.array(base_end, dtype=np.float32)

TOTAL_FRAMES = 60
print(f"Generating {TOTAL_FRAMES} frames...")

for i in range(TOTAL_FRAMES):
    t = i / (TOTAL_FRAMES - 1) # 0.0 to 1.0
    
    # Smooth S-curve easing
    ease_t = 0.5 - 0.5 * np.cos(t * np.pi)
    
    # 1. Morph / cross-fade between start and end
    # We blend with a dynamic lighting shift and soft vignette
    blended = arr_start * (1.0 - ease_t) + arr_end * ease_t
    
    # 2. Camera Zoom & Pan simulation
    # Zoom from 1.0 to 1.15 subtly focusing into the center dessert details
    zoom = 1.0 + 0.15 * ease_t
    frame_img = Image.fromarray(np.clip(blended, 0, 255).astype(np.uint8))
    
    # Apply zoom by resizing and cropping center
    zw, zh = int(TARGET_W * zoom), int(TARGET_H * zoom)
    zoomed = frame_img.resize((zw, zh), Image.Resampling.BILINEAR)
    cx, cy = zw // 2, zh // 2
    crop_x1 = cx - TARGET_W // 2
    crop_y1 = cy - TARGET_H // 2
    frame_cropped = zoomed.crop((crop_x1, crop_y1, crop_x1 + TARGET_W, crop_y1 + TARGET_H))
    
    # 3. Dynamic dessert glow / contrast enhancement
    enhancer = ImageEnhance.Color(frame_cropped)
    frame_enhanced = enhancer.enhance(1.05 + 0.1 * ease_t)
    
    contrast_enhancer = ImageEnhance.Contrast(frame_enhanced)
    frame_enhanced = contrast_enhancer.enhance(1.02 + 0.08 * np.sin(t * np.pi))
    
    # Save as frame_001.webp, frame_002.webp, etc.
    frame_num = i + 1
    out_name = f"frame_{frame_num:03d}.webp"
    out_path = os.path.join(FRAMES_DIR, out_name)
    frame_enhanced.save(out_path, format="WEBP", quality=85)

print("All 60 frames generated successfully!")

# Also compile with ffmpeg into hero-animation.mp4
mp4_out = r"n:\Ausdaure\HappyBeginning\public\hero-animation.mp4"
try:
    cmd = [
        "ffmpeg", "-y",
        "-framerate", "30",
        "-i", os.path.join(FRAMES_DIR, "frame_%03d.webp"),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "22",
        mp4_out
    ]
    subprocess.run(cmd, check=True)
    print(f"Compiled video: {mp4_out}")
except Exception as e:
    print(f"FFmpeg notice: {e}")
