import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:5107/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  login(data: any) {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ décoder token
  decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;

    return jwtDecode(token);
  }

  getRole(): string | null {
    const decoded: any = this.decodeToken();

    return decoded?.role || decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
  }
 

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout() {
    localStorage.removeItem('token');
      this.router.navigate(['/auth/login']);

  }
}