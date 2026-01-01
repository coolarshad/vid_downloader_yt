import yt_dlp
import os
from uuid import uuid4

DOWNLOAD_DIR = "downloads"
os.makedirs(DOWNLOAD_DIR, exist_ok=True)

def fetch_formats(url: str):
    ydl_opts = {
        "quiet": True,
        "skip_download": True,
        "noplaylist": True,
        "no_warnings": True,
        "ignoreerrors": True,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)

    # Extract formats
    formats_list = []
    for f in info.get("formats", []):
        # Compute size in MB
        size_bytes = f.get("filesize") or f.get("filesize_approx")
        if size_bytes is None or size_bytes == 0:
            continue  # skip if size is unknown or 0
        size_mb = round(size_bytes / (1024 * 1024), 2)

        # Only include .mp4 formats
        if f.get("ext") != "mp4":
            continue

        formats_list.append({
            "id": f.get("format_id"),
            "resolution": f.get("resolution") or f.get("height") or "audio",
            "ext": f.get("ext"),
            "fps": f.get("fps"),
            "size_mb": size_mb,
            "type": "mp4" if f.get("vcodec") != "none" else "m4a",  # optional
        })

    # Return full video metadata + formats
    return [{
        "id": info.get("id"),
        "title": info.get("title"),
        "thumbnail": info.get("thumbnail"),
        "duration": info.get("duration"),
        "author": info.get("uploader"),
        "viewCount": info.get("view_count"),
        "url": url,
        "formats": formats_list,
        "direct_url": f.get("url") 
    }]


def download_selected(url: str, format_id: str):
    file_id = str(uuid4())
    output_path = f"{DOWNLOAD_DIR}/{file_id}.mp4"

    ydl_opts = {
        "format": f"{format_id}+bestaudio/best",
        "outtmpl": output_path,
        "merge_output_format": "mp4",
        "quiet": True
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        ydl.download([url])

    return {"file_id": file_id}