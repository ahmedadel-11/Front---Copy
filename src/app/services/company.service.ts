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
   * Get all companies (unpaginated)
   * Uses: GET /api/companies
   */
  getCompanies(): Observable<CompanyDto[]> {
    return this.http.get<CompanyDto[]>(this.apiUrl);
  }

  /**
   * Get companies with pagination and optional search
   * Uses: GET /api/companies/paginated
   * 
   * @param pageNumber - Page number (default: 1, min: 1)
   * @param pageSize - Items per page (default: 20, min: 1, max: 200)
   * @param search - Optional search term to filter by company name (partial match)
   */
  getCompaniesPaginated(
    pageNumber: number = 1,
    pageSize: number = 20,
    search?: string
  ): Observable<PaginatedResult<CompanyDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<PaginatedResult<CompanyDto>>(`${this.apiUrl}/paginated`, { params });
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