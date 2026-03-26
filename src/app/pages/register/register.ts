import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMsg = signal('');
  successMsg = signal('');
  loading = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    this.errorMsg.set('');
    this.successMsg.set('');

    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.errorMsg.set('Por favor completa todos los campos.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMsg.set('Las contraseñas no coinciden.');
      return;
    }

    if (this.password.length < 6) {
      this.errorMsg.set('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    this.loading.set(true);

    setTimeout(() => {
      const result = this.auth.register(this.name, this.email, this.password);
      if (result.success) {
        this.successMsg.set(result.message);
        setTimeout(() => this.router.navigate(['/login']), 1500);
      } else {
        this.errorMsg.set(result.message);
      }
      this.loading.set(false);
    }, 800);
  }
}
