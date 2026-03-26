import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class ProfileComponent implements OnInit {
  auth = inject(AuthService);
  favoritesCount = signal(0);
  memberSince = signal('');

  ngOnInit(): void {
    const favs = JSON.parse(localStorage.getItem('filmi_favorites') || '[]');
    this.favoritesCount.set(favs.length);

    const users = JSON.parse(localStorage.getItem('filmi_users') || '[]');
    const user = users.find((u: any) => u.email === this.auth.currentUser()?.email);
    if (user?.createdAt) {
      const date = new Date(user.createdAt);
      this.memberSince.set(date.toLocaleDateString('es-PE', {
        year: 'numeric', month: 'long', day: 'numeric'
      }));
    }
  }

  getInitial(): string {
    return this.auth.currentUser()?.name?.charAt(0).toUpperCase() || '?';
  }
}
