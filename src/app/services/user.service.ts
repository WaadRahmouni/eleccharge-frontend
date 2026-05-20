import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from 'src/app/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    updateUser(id: string, user: User) {
        throw new Error('Method not implemented.');
    }

  // Modifier le port selon votre backend ASP.NET Core
  private apiUrl = 'http://localhost:5000/api/Users';
    getUsers: any;
  // Exemple alternatif si votre backend tourne sur HTTPS :
  // private apiUrl = 'https://localhost:7048/api/Users';

  constructor(private http: HttpClient) {}

  // Récupérer tous les utilisateurs
  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  
  getById(id: string | number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  create(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  update(id: string | number, user: User): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  delete(id: string | number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}