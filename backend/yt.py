import yt_dlp

url = "https://youtu.be/VHIm7wNofl4"

# Step 1: Show available formats
with yt_dlp.YoutubeDL() as ydl:
    info = ydl.extract_info(url, download=False)

print("\nAvailable formats:")
for f in info['formats']:
    if f.get('vcodec') != 'none':  # show only video formats
        size = round((f.get('filesize_approx') or 0) / 1024 / 1024, 2)
        print(f"{f['format_id']:>5} | {f.get('resolution','N/A'):<10} | {f['ext']:<5} | {size} MB | {f.get('fps', '')} fps")

# Step 2: Choose resolution
fmt_id = input("\nEnter the format ID you want to download (e.g. 137 or 22): ")

# Step 3: Download selected video + best audio
ydl_opts = {
    'outtmpl': 'downloads/%(title)s.%(ext)s',
    'format': f'{fmt_id}+bestaudio/best',
    'merge_output_format': 'mp4',
}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    ydl.download([url])

print("✅ Downloaded selected resolution with audio merged!")
