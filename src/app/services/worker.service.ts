import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { WorkerDto, CreateWorkerDto, UpdateWorkerDto, PaginatedResult } from '../shared';

@Injectable({
  providedIn: 'root'
})
export class WorkerService {
  private apiUrl = `${environment.apiUrl}/api/workers`;

  constructor(private http: HttpClient) {}

  /**
   * Get all workers (supports optional pagination)
   * @param pageNumber - Optional page number (default: 1)
   * @param pageSize - Optional page size (default: 20)
   * @param paginated - If true, returns PaginatedResult, otherwise returns array
   */
  getWorkers(pageNumber?: number, pageSize?: number): Observable<WorkerDto[]>;
  getWorkers(pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<WorkerDto>>;
  getWorkers(pageNumber?: number, pageSize?: number, paginated?: boolean): Observable<WorkerDto[] | PaginatedResult<WorkerDto>> {
    if (pageNumber !== undefined && pageSize !== undefined && paginated) {
      const params = new HttpParams()
        .set('pageNumber', pageNumber.toString())
        .set('pageSize', pageSize.toString());
      
      return this.http.get<PaginatedResult<WorkerDto>>(this.apiUrl, { params });
    }
    
    return this.http.get<WorkerDto[]>(this.apiUrl);
  }

  getWorker(id: number): Observable<WorkerDto> {
    return this.http.get<WorkerDto>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get workers by company (supports optional pagination)
   * @param companyId - Company ID to filter by
   * @param pageNumber - Optional page number
   * @param pageSize - Optional page size
   * @param paginated - If true, returns PaginatedResult
   */
  getWorkersByCompany(companyId: number, pageNumber?: number, pageSize?: number): Observable<WorkerDto[]>;
  getWorkersByCompany(companyId: number, pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<WorkerDto>>;
  getWorkersByCompany(companyId: number, pageNumber?: number, pageSize?: number, paginated?: boolean): Observable<WorkerDto[] | PaginatedResult<WorkerDto>> {
    if (pageNumber !== undefined && pageSize !== undefined && paginated) {
      const params = new HttpParams()
        .set('pageNumber', pageNumber.toString())
        .set('pageSize', pageSize.toString());
      
      return this.http.get<PaginatedResult<WorkerDto>>(`${this.apiUrl}/by-company/${companyId}`, { params });
    }
    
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