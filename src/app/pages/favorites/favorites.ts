import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SongsService, Song } from '../../core/services/songs';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss'
})
export class FavoritesComponent implements OnInit {
  favorites = signal<Song[]>([]);
  successMsg = signal('');

  constructor(public songsService: SongsService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    const favs = JSON.parse(localStorage.getItem('filmi_favorites') || '[]');
    this.favorites.set(favs);
  }

  removeFavorite(id: number): void {
    const favs = this.favorites().filter(s => s.id !== id);
    localStorage.setItem('filmi_favorites', JSON.stringify(favs));
    this.favorites.set(favs);
    this.successMsg.set('Eliminado de favoritos');
    setTimeout(() => this.successMsg.set(''), 2500);
  }

  clearAll(): void {
    localStorage.removeItem('filmi_favorites');
    this.favorites.set([]);
    this.successMsg.set('Lista de favoritos limpiada');
    setTimeout(() => this.successMsg.set(''), 2500);
  }

  onImgError(event: any): void {
    event.target.src = 'placeholder.png';
  }
}
