import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  LegacyCompanyDto, 
  LegacyWorkerDto, 
  PaginatedResult 
} from '../shared/types/api.types';

/**
 * Service for accessing legacy USLDeskTop database data (read-only)
 */
@Injectable({
  providedIn: 'root'
})
export class LegacyService {
  private apiUrl = `${environment.apiUrl}/api/legacy`;

  constructor(private http: HttpClient) {}

  /**
   * Get paginated list of legacy companies from old database
   * @param search - Filter by company name (partial match)
   * @param pageNumber - Page number (default: 1, min: 1)
   * @param pageSize - Items per page (default: 20, min: 1, max: 200)
   */
  getLegacyCompanies(
    search?: string,
    pageNumber: number = 1,
    pageSize: number = 20
  ): Observable<PaginatedResult<LegacyCompanyDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<PaginatedResult<LegacyCompanyDto>>(
      `${this.apiUrl}/companies`,
      { params }
    );
  }

  /**
   * Get a specific legacy company by ID
   * @param customerId - Legacy CustomerID
   */
  getLegacyCompanyById(customerId: number): Observable<LegacyCompanyDto> {
    return this.http.get<LegacyCompanyDto>(`${this.apiUrl}/companies/${customerId}`);
  }

  /**
   * Get paginated list of legacy workers (CustomerPerson) from old database
   * @param customerId - Filter by company ID
   * @param email - Filter by exact email match
   * @param includeBlocked - Include blocked workers (default: false)
   * @param pageNumber - Page number (default: 1)
   * @param pageSize - Items per page (default: 20, max: 200)
   */
  getLegacyWorkers(
    customerId?: number,
    email?: string,
    includeBlocked: boolean = false,
    pageNumber: number = 1,
    pageSize: number = 20
  ): Observable<PaginatedResult<LegacyWorkerDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('includeBlocked', includeBlocked.toString());

    if (customerId !== undefined) {
      params = params.set('customerId', customerId.toString());
    }

    if (email) {
      params = params.set('email', email);
    }

    return this.http.get<PaginatedResult<LegacyWorkerDto>>(
      `${this.apiUrl}/workers`,
      { params }
    );
  }

  /**
   * Get all legacy workers for a specific company
   * @param customerId - Legacy CustomerID
   * @param includeBlocked - Include blocked workers (default: false)
   * @param pageNumber - Page number (default: 1)
   * @param pageSize - Items per page (default: 20)
   */
  getLegacyWorkersByCompany(
    customerId: number,
    includeBlocked: boolean = false,
    pageNumber: number = 1,
    pageSize: number = 20
  ): Observable<PaginatedResult<LegacyWorkerDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('includeBlocked', includeBlocked.toString());

    return this.http.get<PaginatedResult<LegacyWorkerDto>>(
      `${this.apiUrl}/companies/${customerId}/workers`,
      { params }
    );
  }
}
