from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from ytmusicapi import YTMusic

# Initialize YTMusic with optional auth headers if you want to support authenticated requests
# If you don't have headers_auth.json, just call YTMusic() without arguments
try:
    ytmusic = YTMusic('headers_auth.json')  # Use your headers file if available
except Exception:
    ytmusic = YTMusic()

app = FastAPI()

# Allow CORS for development frontend server (adjust origins as needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # In production, replace "*" with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/search")
async def search_tracks(query: str = Query(..., min_length=1)):
    """
    Search YouTube Music tracks by query string.
    """
    results = ytmusic.search(query, filter="songs")
    return results

@app.get("/api/popular-tracks")
async def popular_tracks():
    """
    Get trending charts from YouTube Music.
    """
    charts = ytmusic.get_charts()
    return charts.get("songs", charts)  # Return "songs" list or whole charts if no "songs"

@app.get("/api/tracks-by-genre")
async def tracks_by_genre(genre: str = Query(..., min_length=1)):
    """
    Search tracks filtered by genre keyword (best effort).
    """
    results = ytmusic.search(f"{genre} music", filter="songs")
    return results
