import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { WorkerDto, CreateWorkerDto, UpdateWorkerDto } from '../shared';

@Injectable({
  providedIn: 'root'
})
export class WorkerService {
  private apiUrl = `${environment.apiUrl}/api/workers`;

  constructor(private http: HttpClient) {}

  getWorkers(): Observable<WorkerDto[]> {
    return this.http.get<WorkerDto[]>(this.apiUrl);
  }

  getWorker(id: number): Observable<WorkerDto> {
    return this.http.get<WorkerDto>(`${this.apiUrl}/${id}`);
  }

  // Get workers by company
  getWorkersByCompany(companyId: number): Observable<WorkerDto[]> {
    return this.http.get<WorkerDto[]>(`${this.apiUrl}/by-company/${companyId}`);
  }

  // Get worker by email
  getWorkerByEmail(email: string): Observable<WorkerDto> {
    return this.http.get<WorkerDto>(`${this.apiUrl}/by-email/${encodeURIComponent(email)}`);
  }

  createWorker(worker: CreateWorkerDto): Observable<WorkerDto> {
    return this.http.post<WorkerDto>(this.apiUrl, worker);
  }

  updateWorker(id: number, worker: UpdateWorkerDto): Observable<WorkerDto> {
    return this.http.put<WorkerDto>(`${this.apiUrl}/${id}`, worker);
  }

  deleteWorker(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}