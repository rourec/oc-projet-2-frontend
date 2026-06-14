import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/Student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  constructor(private httpClient: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  findAll(): Observable<Student[]> {
    return this.httpClient.get<Student[]>('/api/students', {
      headers: this.getAuthHeaders()
    });
  }

  findById(id: number): Observable<Student> {
    return this.httpClient.get<Student>(`/api/students/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  create(student: Student): Observable<Student> {
    return this.httpClient.post<Student>('/api/students', student, {
      headers: this.getAuthHeaders()
    });
  }

  update(id: number, student: Student): Observable<Student> {
    return this.httpClient.put<Student>(`/api/students/${id}`, student, {
      headers: this.getAuthHeaders()
    });
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`/api/students/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
}
