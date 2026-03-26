import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';

export interface Song {
  id: number;
  name: string;
  artistName: string;
  albumName: string;
  year: string;
  duration: number;
  image: string;
  previewUrl: string;
  trackViewUrl: string;
  genre: string;
}

@Injectable({ providedIn: 'root' })
export class SongsService {
  private readonly BASE_URL = 'https://itunes.apple.com/search';

  private readonly FEATURED_QUERIES = [
    'arijit singh',
    'bollywood hits',
    'shreya ghoshal',
    'atif aslam',
    'ar rahman'
  ];

  constructor(private http: HttpClient) {}

  searchSongs(query: string, page = 1, limit = 12): Observable<{ songs: Song[]; total: number }> {
    const offset = (page - 1) * limit;
    const params = new HttpParams()
      .set('term', query)
      .set('media', 'music')
      .set('limit', limit.toString())
      .set('offset', offset.toString())
      .set('country', 'IN');

    return this.http.get<any>(this.BASE_URL, { params }).pipe(
      map(res => ({
        songs: (res.results || []).map((item: any) => this.mapSong(item)),
        total: res.resultCount > limit ? res.resultCount * 3 : limit * 3
      })),
      catchError(() => of({ songs: [], total: 0 }))
    );
  }

  getFeaturedSongs(page = 1, limit = 12): Observable<{ songs: Song[]; total: number }> {
    const query = this.FEATURED_QUERIES[Math.floor(Math.random() * this.FEATURED_QUERIES.length)];
    return this.searchSongs(query, page, limit);
  }

  getSongById(id: string): Observable<Song | null> {
    const params = new HttpParams()
      .set('id', id)
      .set('media', 'music');

    return this.http.get<any>('https://itunes.apple.com/lookup', { params }).pipe(
      map(res => res.results?.[0] ? this.mapSong(res.results[0]) : null),
      catchError(() => of(null))
    );
  }

  private mapSong(item: any): Song {
    return {
      id: item.trackId,
      name: item.trackName || 'Sin título',
      artistName: item.artistName || 'Artista desconocido',
      albumName: item.collectionName || '',
      year: item.releaseDate ? new Date(item.releaseDate).getFullYear().toString() : '',
      duration: item.trackTimeMillis || 0,
      image: item.artworkUrl100?.replace('100x100', '300x300') || '',
      previewUrl: item.previewUrl || '',
      trackViewUrl: item.trackViewUrl || '',
      genre: item.primaryGenreName || 'Bollywood'
    };
  }

  getImageUrl(song: Song): string {
    return song.image || 'placeholder.png';
  }

  getArtistName(song: Song): string {
    return song.artistName;
  }

  formatDuration(ms: number): string {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  getYouTubeUrl(song: Song): string {
    const query = encodeURIComponent(`${song.name} ${song.artistName} official`);
    return `https://www.youtube.com/results?search_query=${query}`;
  }
}
