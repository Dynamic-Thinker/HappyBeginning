import json
import os
import subprocess
import sys

with open('src/data/instagramProcessed.json', 'r', encoding='utf-8') as f:
    reels = json.load(f)

os.makedirs('public/assets/instagram', exist_ok=True)

for reel in reels:
    r_id = reel['id']
    url = reel['url']
    target = f'public/assets/instagram/reel_{r_id}.mp4'
    if os.path.exists(target) and os.path.getsize(target) > 100000:
        print(f"Reel {r_id} already exists ({os.path.getsize(target)} bytes), skipping.")
        continue
    print(f"Downloading Reel {r_id} from {url}...")
    cmd = [
        sys.executable, '-m', 'yt_dlp',
        '--no-playlist',
        '-f', 'b[ext=mp4]/b',
        '-o', target,
        url
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if res.returncode == 0:
            print(f"Reel {r_id} downloaded successfully ({os.path.getsize(target)} bytes).")
        else:
            print(f"Failed to download Reel {r_id}: {res.stderr}")
    except Exception as e:
        print(f"Error downloading Reel {r_id}: {e}")

print("All downloads finished.")
