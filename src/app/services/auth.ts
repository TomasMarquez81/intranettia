import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private loggedIn = false;
  private username = '';

  constructor() {
    const storedUser = localStorage.getItem('username');
    if (storedUser) {
      this.loggedIn = true;
      this.username = storedUser;
    }
  }

  login({ username, password }: any): boolean {
    if (username === 'elbecario@tia.es' && password === '123') {
      this.loggedIn = true;
      this.username = username;
      localStorage.setItem('username', username);
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn = false;
    this.username = '';
    localStorage.removeItem('username');
  }

  isLogged(): boolean {
    return this.loggedIn;
  }

  getUsername(): string {
    return this.username;
  }
}
