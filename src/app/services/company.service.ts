import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CompanyDto, CreateCompanyDto, UpdateCompanyDto, PaginatedResult } from '../shared';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = `${environment.apiUrl}/api/companies`;

  constructor(private http: HttpClient) {}

  /**
   * Get all companies (supports optional pagination)
   * @param pageNumber - Optional page number (default: 1)
   * @param pageSize - Optional page size (default: 20)
   * @param paginated - If true, returns PaginatedResult, otherwise returns array
   */
  getCompanies(pageNumber?: number, pageSize?: number): Observable<CompanyDto[]>;
  getCompanies(pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<CompanyDto>>;
  getCompanies(pageNumber?: number, pageSize?: number, paginated?: boolean): Observable<CompanyDto[] | PaginatedResult<CompanyDto>> {
    if (pageNumber !== undefined && pageSize !== undefined && paginated) {
      const params = new HttpParams()
        .set('pageNumber', pageNumber.toString())
        .set('pageSize', pageSize.toString());
      
      return this.http.get<PaginatedResult<CompanyDto>>(this.apiUrl, { params });
    }
    
    return this.http.get<CompanyDto[]>(this.apiUrl);
  }

  getCompany(id: number): Observable<CompanyDto> {
    return this.http.get<CompanyDto>(`${this.apiUrl}/${id}`);
  }

  createCompany(company: CreateCompanyDto): Observable<CompanyDto> {
    return this.http.post<CompanyDto>(this.apiUrl, company);
  }

  updateCompany(id: number, company: UpdateCompanyDto): Observable<CompanyDto> {
    return this.http.put<CompanyDto>(`${this.apiUrl}/${id}`, company);
  }

  deleteCompany(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}