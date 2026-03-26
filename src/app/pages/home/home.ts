import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  genres = [
    'A.R. Rahman', 'Shah Rukh Khan', 'Aashiqui 2',
    'Romantic', 'Dilwale', 'Item Song',
    'Lata Mangeshkar', 'Sad Song', 'Kabhi Khushi', 'Dance Number'
  ];

  tools = [
    {
      icon: 'list',
      color: 'rgba(245,166,35,0.1)',
      iconColor: '#f5a623',
      title: 'Catálogo',
      desc: 'Explora todas las canciones con filtros por película, año y género.',
      route: '/songs'
    },
    {
      icon: 'heart',
      color: 'rgba(231,76,60,0.1)',
      iconColor: '#E74C3C',
      title: 'Favoritos',
      desc: 'Guarda las canciones que más te emocionan en tu lista personal.',
      route: '/favorites'
    },
    {
      icon: 'play',
      color: 'rgba(46,204,113,0.1)',
      iconColor: '#2ecc71',
      title: 'Detalle',
      desc: 'Ve letra, película y escúchala en YouTube al instante.',
      route: '/songs'
    },
    {
      icon: 'user',
      color: 'rgba(155,89,182,0.1)',
      iconColor: '#9b59b6',
      title: 'Mi cuenta',
      desc: 'Regístrate para guardar tu perfil y sincronizar tus favoritos.',
      route: '/register'
    }
  ];
}
