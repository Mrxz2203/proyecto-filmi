import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SongsService, Song } from '../../core/services/songs';

@Component({
  selector: 'app-song-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './song-detail.html',
  styleUrl: './song-detail.scss'
})
export class SongDetailComponent implements OnInit {
  song = signal<Song | null>(null);
  loading = signal(true);
  isFavorite = signal(false);
  successMsg = signal('');

  constructor(
    private route: ActivatedRoute,
    public songsService: SongsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.songsService.getSongById(id).subscribe({
        next: (song) => {
          this.song.set(song);
          this.loading.set(false);
          if (song) this.checkFavorite(song.id);
        },
        error: () => this.loading.set(false)
      });
    }
  }

  checkFavorite(id: number): void {
    const favs = JSON.parse(localStorage.getItem('filmi_favorites') || '[]');
    this.isFavorite.set(favs.some((s: Song) => s.id === id));
  }

  toggleFavorite(): void {
    const song = this.song();
    if (!song) return;

    const favs = JSON.parse(localStorage.getItem('filmi_favorites') || '[]');
    const exists = favs.some((s: Song) => s.id === song.id);

    if (exists) {
      const updated = favs.filter((s: Song) => s.id !== song.id);
      localStorage.setItem('filmi_favorites', JSON.stringify(updated));
      this.isFavorite.set(false);
      this.successMsg.set('Eliminado de favoritos');
    } else {
      favs.push(song);
      localStorage.setItem('filmi_favorites', JSON.stringify(favs));
      this.isFavorite.set(true);
      this.successMsg.set('¡Añadido a favoritos!');
    }

    setTimeout(() => this.successMsg.set(''), 2500);
  }

  openYouTube(): void {
    const song = this.song();
    if (!song) return;
    window.open(this.songsService.getYouTubeUrl(song), '_blank');
  }

  onImgError(event: any): void {
    event.target.src = 'placeholder.png';
  }
}
