import { Track, Artist } from '../types/music';

// Base URL of your FastAPI backend (adjust as needed for prod or proxy)
const BASE_URL = 'http://localhost:8000/api';

class YTMusicApiService {
  private async makeRequest(endpoint: string, params: Record<string, any> = {}) {
    try {
      // Construct URL with params
      const url = new URL(`${BASE_URL}/${endpoint}`);
      Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, String(value)));

      const response = await fetch(url.toString());
      if (!response.ok) throw new Error(`API request failed: ${response.statusText}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      // You can optionally return mock data here if needed
      return { results: [] };
    }
  }

  async getPopularTracks(): Promise<Track[]> {
    const data = await this.makeRequest('popular-tracks');
    // The backend returns an array of tracks directly (not wrapped in "results")
    return this.transformTracks(data || []);
  }

  async searchTracks(query: string): Promise<Track[]> {
    if (!query.trim()) return [];
    const data = await this.makeRequest('search', { query });
    return this.transformTracks(data || []);
  }

  async getTracksByGenre(genre: string): Promise<Track[]> {
    const data = await this.makeRequest('tracks-by-genre', { genre });
    return this.transformTracks(data || []);
  }

  async getFeaturedArtists(): Promise<Artist[]> {
    // If you want featured artists, you can create a new backend endpoint.
    // For now, return empty or implement later.
    return [];
  }

  private transformTracks(apiTracks: any[]): Track[] {
    // ytmusicapi returns tracks in a different structure; you need to map fields accordingly
    return apiTracks.map((track: any) => ({
      id: track.videoId || track.video_id || track.id || 'unknown-id',
      title: track.title || 'Unknown Title',
      artist: Array.isArray(track.artists)
        ? track.artists.map((a: any) => a.name).join(', ')
        : (track.artists?.name || 'Unknown Artist'),
      album: track.album?.name || 'Unknown Album',
      duration: this.parseDurationToSeconds(track.duration || '0:00'),
      image:
        track.thumbnails && track.thumbnails.length > 0
          ? track.thumbnails[track.thumbnails.length - 1].url
          : 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
      audioUrl: '', // ytmusicapi does not provide direct audio URL, streaming handled differently
      genre: track.genre || 'Electronic',
      releaseDate: track.releaseDate || '',
    }));
  }

  private parseDurationToSeconds(durationStr: string): number {
    // durationStr format: "3:45" or "0:03:15"
    const parts = durationStr.split(':').map((p) => parseInt(p, 10));
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 1) {
      return parts[0];
    }
    return 0;
  }
}

export const ytmusicApi = new YTMusicApiService();
