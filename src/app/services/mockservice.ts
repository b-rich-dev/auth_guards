import { Injectable, signal, WritableSignal } from '@angular/core';
import { LoginModel } from '../components/signup/signup';

const ADMIN_EMAIL = 'admin@example.com';

@Injectable({
  providedIn: 'root',
})
export class Mockservice {
  loggedIn: WritableSignal<boolean> = signal(false);
  isAdmin: WritableSignal<boolean> = signal(false);

  signUp(data: LoginModel) {
    localStorage.setItem('email', data.email);
    localStorage.setItem('password', data.password);
    this.isAdmin.set(data.email === ADMIN_EMAIL);
  }

  login(data: LoginModel): boolean {
    const mail = localStorage.getItem('email');
    const pw = localStorage.getItem('password');

    const success = mail === data.email && pw === data.password;
    this.loggedIn.set(success);
    this.isAdmin.set(success && data.email === ADMIN_EMAIL);
    return success;
  }

  logout() {
    this.loggedIn.set(false);
    this.isAdmin.set(false);
  }
}
