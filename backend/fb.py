import yt_dlp

url = input("Enter video URL (YouTube, Facebook, Instagram, Twitter, etc.): ")

# Step 1: Extract info (no download)
with yt_dlp.YoutubeDL({}) as ydl:
    info = ydl.extract_info(url, download=False)
    formats = info.get('formats', [])

# Step 2: List available formats
print(f"\nAvailable formats for: {info.get('title')}\n")
print(f"{'ID':<6} {'Resolution':<10} {'Ext':<6} {'Size':<10} {'FPS':<5}")
print("-" * 50)

for f in formats:
    size_bytes = f.get('filesize') or f.get('filesize_approx')
    size = f"{round(size_bytes / (1024*1024), 2)} MB" if size_bytes else "?"
    resolution = f.get('resolution') or f.get('height') or 'audio'
    fps = f.get('fps') or ''
    print(f"{f['format_id']:<6} {resolution:<10} {f['ext']:<6} {size:<10} {fps:<5}")

# Step 3: Let user choose format
fmt_id = input("\nEnter the format ID you want to download: ")

# Step 4: Download selected video + audio
ydl_opts = {
    'outtmpl': 'downloads/%(title)s.%(ext)s',
    'format': f'{fmt_id}+bestaudio/best',
    'merge_output_format': 'mp4',
}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    ydl.download([url])

print("\n✅ Download complete!")
