export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  image: string;
  audioUrl: string;
  genre?: string;
  releaseDate?: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  joindate: string;
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  image: string;
  releasedate: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  image: string;
  tracks: Track[];
}