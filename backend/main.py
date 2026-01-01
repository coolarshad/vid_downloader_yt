from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from pydantic import BaseModel
from service import fetch_formats, download_selected, direct_url
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str

class DownloadRequest(BaseModel):
    url: str
    format_id: str

@app.post("/video/formats")
def get_formats(data: URLRequest):
    return fetch_formats(data.url)

@app.post("/video/download")
def download_video(data: DownloadRequest):
    return download_selected(data.url, data.format_id)

@app.get("/video/file/{file_id}")
def get_file(file_id: str):
    path = f"downloads/{file_id}.mp4"
    if not os.path.exists(path):
        raise HTTPException(404, "File not found")
    return FileResponse(path, filename=f"{file_id}.mp4")

@app.get("/api/test")
def test_api():
    return {"status": "Connected!", "data": "FastAPI is talking to React"}

# # 2. Path Configuration
# # This finds the absolute path to /my-fullstack-app/frontend/dist
# BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# FRONTEND_DIR = os.path.join(BASE_DIR, "frontend", "dist")

# # 3. Mount Static Assets (CSS, JS)
# # React looks for these in /assets/
# app.mount("/assets", StaticFiles(directory=os.path.join(FRONTEND_DIR, "assets")), name="static")

# # 4. Catch-all Route
# # Serves index.html for the root (/) and any React Router paths
# @app.get("/{full_path:path}")
# async def serve_react(full_path: str):
#     # Check if user is asking for a specific file in dist (like favicon.ico)
#     static_file = os.path.join(FRONTEND_DIR, full_path)
#     if os.path.isfile(static_file):
#         return FileResponse(static_file)
    
#     # Otherwise, return the main index.html
#     return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))