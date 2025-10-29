import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class NotesService {
  private readonly baseUrl = 'http://localhost:5200/api/notes';

  constructor(private http: HttpClient) {}

  list(): Observable<Note[]> {
    return this.http.get<Note[]>(this.baseUrl);
  }

  get(id: number): Observable<Note> {
    return this.http.get<Note>(`${this.baseUrl}/${id}`);
  }

  create(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Observable<Note> {
    return this.http.post<Note>(this.baseUrl, note);
  }

  update(id: number, note: Partial<Note>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, note);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}



