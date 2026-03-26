import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USERS_KEY = 'filmi_users';
  private readonly SESSION_KEY = 'filmi_session';

  isLoggedIn = signal(false);
  currentUser = signal<SessionUser | null>(null);

  constructor(private router: Router) {
    this.restoreSession();
  }

  private restoreSession(): void {
    const raw = localStorage.getItem(this.SESSION_KEY);
    if (raw) {
      const user = JSON.parse(raw);
      this.isLoggedIn.set(true);
      this.currentUser.set(user);
    }
  }

  register(name: string, email: string, password: string): { success: boolean; message: string } {
    const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    if (users.find((u: any) => u.email === email)) {
      return { success: false, message: 'Este correo ya está registrado.' };
    }
    const newUser = {
      id: crypto.randomUUID(),
      name, email, password,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return { success: true, message: '¡Registro exitoso! Redirigiendo...' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Correo o contraseña incorrectos.' };
    }
    const session: SessionUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    this.isLoggedIn.set(true);
    this.currentUser.set(session);
    return { success: true, message: 'Bienvenido, ' + user.name };
  }

  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/']);
  }
}
