import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { WorkerClassDto, CreateWorkerClassDto, UpdateWorkerClassDto, WorkerDto, EffectiveLimitDetails } from '../shared';

@Injectable({
  providedIn: 'root'
})
export class WorkerClassService {
  private apiUrl = `${environment.apiUrl}/api/workerclasses`;

  constructor(private http: HttpClient) {}

  getWorkerClasses(): Observable<WorkerClassDto[]> {
    return this.http.get<WorkerClassDto[]>(this.apiUrl);
  }

  getWorkerClass(id: number): Observable<WorkerClassDto> {
    return this.http.get<WorkerClassDto>(`${this.apiUrl}/${id}`);
  }

  // Get workers in a specific class
  getWorkersInClass(id: number): Observable<WorkerDto[]> {
    return this.http.get<WorkerDto[]>(`${this.apiUrl}/${id}/workers`);
  }

  // Get workers with effective limits for a specific class
  getWorkersWithEffectiveLimits(id: number): Observable<EffectiveLimitDetails[]> {
    return this.http.get<EffectiveLimitDetails[]>(`${this.apiUrl}/${id}/workers/effective-limits`);
  }

  createWorkerClass(workerClass: CreateWorkerClassDto): Observable<WorkerClassDto> {
    return this.http.post<WorkerClassDto>(this.apiUrl, workerClass);
  }

  updateWorkerClass(id: number, workerClass: UpdateWorkerClassDto): Observable<WorkerClassDto> {
    return this.http.put<WorkerClassDto>(`${this.apiUrl}/${id}`, workerClass);
  }

  deleteWorkerClass(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}