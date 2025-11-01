import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SyncResult } from '../shared/types/api.types';

/**
 * Service for synchronizing legacy data to new database
 * WARNING: This service modifies the database. Ensure proper authorization.
 */
@Injectable({
  providedIn: 'root'
})
export class SyncService {
  private apiUrl = `${environment.apiUrl}/api/sync`;

  constructor(private http: HttpClient) {}

  /**
   * Import legacy companies and workers into the new billing system
   * 
   * Process:
   * 1. Reads active companies (not deleted) from legacy DB
   * 2. Filters non-blocked workers (CustomerPerson)
   * 3. Creates/updates companies in new DB with configured DefaultCompanyLimit
   * 4. Creates/updates workers with configured DefaultWorkerLimit
   * 5. Assigns workers to configured WorkerClassName class
   * 6. If class doesn't exist, creates it with DefaultWorkerClassLimit
   * 
   * @param companyId - Optional: Sync only a specific legacy company (incremental sync)
   * @returns Sync statistics (companies and workers created/updated)
   */
  syncLegacyData(companyId?: number): Observable<SyncResult> {
    let params = new HttpParams();
    
    if (companyId !== undefined) {
      params = params.set('companyId', companyId.toString());
    }

    return this.http.post<SyncResult>(
      `${this.apiUrl}/legacy`,
      null,
      { params }
    );
  }

  /**
   * Full sync of all legacy data
   * Use this for initial data migration
   */
  syncAllLegacyData(): Observable<SyncResult> {
    return this.syncLegacyData();
  }

  /**
   * Incremental sync for a specific company
   * Use this to add new legacy customers or for testing
   * 
   * @param companyId - Legacy CustomerID to sync
   */
  syncSingleCompany(companyId: number): Observable<SyncResult> {
    return this.syncLegacyData(companyId);
  }
}
