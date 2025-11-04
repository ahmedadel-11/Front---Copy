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
   * Get all workers (unpaginated)
   * Uses: GET /api/workers
   */
  getWorkers(): Observable<WorkerDto[]> {
    return this.http.get<WorkerDto[]>(this.apiUrl);
  }

  /**
   * Get workers with pagination and filters
   * Uses: GET /api/workers/paginated
   * 
   * @param pageNumber - Page number (default: 1, min: 1)
   * @param pageSize - Items per page (default: 20, min: 1, max: 200)
   * @param companyId - Optional: Filter by company ID
   * @param email - Optional: Filter by exact email match
   * @param name - Optional: Search by worker name (partial match)
   * @param includeBlocked - Include blocked workers (default: false)
   */
  getWorkersPaginated(
    pageNumber: number = 1,
    pageSize: number = 20,
    companyId?: number,
    email?: string,
    name?: string,
    includeBlocked: boolean = false
  ): Observable<PaginatedResult<WorkerDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('includeBlocked', includeBlocked.toString());

    if (companyId !== undefined) {
      params = params.set('companyId', companyId.toString());
    }

    if (email) {
      params = params.set('email', email);
    }

    if (name) {
      params = params.set('name', name);
    }

    return this.http.get<PaginatedResult<WorkerDto>>(`${this.apiUrl}/paginated`, { params });
  }

  getWorker(id: number): Observable<WorkerDto> {
    return this.http.get<WorkerDto>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get workers by company (unpaginated)
   * Uses: GET /api/workers/by-company/{companyId}
   */
  getWorkersByCompany(companyId: number): Observable<WorkerDto[]> {
    return this.http.get<WorkerDto[]>(`${this.apiUrl}/by-company/${companyId}`);
  }

  /**
   * Get workers by company with pagination
   * Uses: GET /api/workers/by-company/{companyId}/paginated
   * 
   * @param companyId - Company ID to filter by
   * @param pageNumber - Page number (default: 1)
   * @param pageSize - Items per page (default: 20, max: 200)
   * @param includeBlocked - Include blocked workers (default: false)
   */
  getWorkersByCompanyPaginated(
    companyId: number,
    pageNumber: number = 1,
    pageSize: number = 20,
    includeBlocked: boolean = false
  ): Observable<PaginatedResult<WorkerDto>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('includeBlocked', includeBlocked.toString());

    return this.http.get<PaginatedResult<WorkerDto>>(
      `${this.apiUrl}/by-company/${companyId}/paginated`,
      { params }
    );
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