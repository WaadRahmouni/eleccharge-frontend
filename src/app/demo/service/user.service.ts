// src/app/services/user.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    role: string;
    password?: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {

    // Modifier l'URL selon votre backend Spring Boot
    private apiUrl = 'http://localhost:8080/api/users';

    constructor(private http: HttpClient) {}

    /**
     * Récupérer tous les utilisateurs
     * GET /api/users
     */
    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    /**
     * Récupérer un utilisateur par ID
     * GET /api/users/{id}
     */
    getUserById(id: string): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    /**
     * Créer un nouvel utilisateur
     * POST /api/users
     */
    createUser(user: User): Observable<User> {
        return this.http.post<User>(this.apiUrl, user);
    }

    /**
     * Mettre à jour un utilisateur
     * PUT /api/users/{id}
     */
    updateUser(id: string, user: User): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/${id}`, user);
    }

    /**
     * Supprimer un utilisateur
     * DELETE /api/users/{id}
     */
    deleteUser(id: string): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}