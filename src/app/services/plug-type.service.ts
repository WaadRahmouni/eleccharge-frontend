import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PlugType } from '../models/plug-type.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PlugTypeService {

  private apiUrl = 'http://localhost:5107/api/PlugTypes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<PlugType[]> {
    return this.http.get<PlugType[]>(this.apiUrl);
  }

  create(data: PlugType): Observable<PlugType> {
    return this.http.post<PlugType>(this.apiUrl, data);
  }

  update(id: number, data: PlugType) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}