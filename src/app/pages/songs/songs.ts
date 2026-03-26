import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SongsService, Song } from '../../core/services/songs';
@Component({
  selector: 'app-songs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './songs.html',
  styleUrl: './songs.scss'
})
export class SongsComponent implements OnInit {
  songs = signal<Song[]>([]);
  loading = signal(true);
  error = signal(false);
  searchQuery = '';
  activeFilter = 'arijit singh';

  currentPage = signal(1);
  totalPages = signal(1);
  readonly LIMIT = 12;

  quickSearches = [
    { label: '🎤 Arijit Singh',    query: 'arijit singh'   },
    { label: '🎵 Bollywood Hits',  query: 'bollywood hits' },
    { label: '💃 Shreya Ghoshal',  query: 'shreya ghoshal' },
    { label: '🎶 Atif Aslam',      query: 'atif aslam'     },
    { label: '🎼 AR Rahman',       query: 'ar rahman'      },
    { label: '❤️ Romantic',        query: 'romantic hindi' }
  ];

  constructor(public songsService: SongsService) {}

  ngOnInit(): void {
    this.loadSongs();
  }

  loadSongs(): void {
    this.loading.set(true);
    this.error.set(false);

    this.songsService.searchSongs(this.activeFilter, this.currentPage(), this.LIMIT)
      .subscribe({
        next: ({ songs, total }: { songs: Song[], total: number }) => {
          this.songs.set(songs);
          this.totalPages.set(Math.ceil(total / this.LIMIT));
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        }
      });
  }

  search(): void {
    if (!this.searchQuery.trim()) return;
    this.activeFilter = this.searchQuery.trim();
    this.currentPage.set(1);
    this.loadSongs();
  }

  quickSearch(query: string): void {
    this.activeFilter = query;
    this.searchQuery = '';
    this.currentPage.set(1);
    this.loadSongs();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    this.loadSongs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getPages(): number[] {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (current > 3) pages.push(-1);
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      pages.push(i);
    }
    if (current < total - 2) pages.push(-1);
    pages.push(total);

    return pages;
  }

  onImgError(event: any): void {
    event.target.src = 'placeholder.png';
  }
}
