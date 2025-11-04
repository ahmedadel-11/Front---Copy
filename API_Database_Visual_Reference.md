# API & Database Quick Visual Reference

## ?? **API Endpoints Overview**

```
?? Billing System API
?
??? ?? Authentication (1 endpoint)
?   ??? POST /api/auth/login
?
??? ?? Companies (6 endpoints)
?   ??? GET    /api/companies
?   ??? GET    /api/companies/paginated
?   ??? GET    /api/companies/{id}
?   ??? POST   /api/companies
?   ??? PUT    /api/companies/{id}
?   ??? DELETE /api/companies/{id}
?
??? ?? Workers (9 endpoints)
?   ??? GET    /api/workers
?   ??? GET    /api/workers/paginated
?   ??? GET    /api/workers/{id}
?   ??? GET    /api/workers/by-company/{companyId}
?   ??? GET    /api/workers/by-company/{companyId}/paginated
?   ??? GET    /api/workers/by-email/{email}
?   ??? POST   /api/workers
?   ??? PUT    /api/workers/{id}
?   ??? DELETE /api/workers/{id}
?
??? ???  Worker Classes (5 endpoints)
    ??? GET    /api/workerclasses
    ??? GET    /api/workerclasses/{id}
    ??? POST   /api/workerclasses
    ??? PUT    /api/workerclasses/{id}
    ??? DELETE /api/workerclasses/{id}
```

**Total Endpoints**: 21

---

## ?? **Database Architecture**

```mermaid
graph TB
    subgraph "Client Application"
        A[Frontend/Postman/API Client]
    end
    
    subgraph "API Layer"
        B[ASP.NET Core Web API]
        C[BillingDataEnrichmentService]
    end
    
    subgraph "USLDeskTop Database - Primary"
        D[(CustomerMain<br/>Companies)]
        E[(CustomerPerson<br/>Workers)]
    end
    
    subgraph "BillingSystemDb - Auxiliary"
        F[(LegacyCompanyLimits<br/>Billing Limits)]
        G[(LegacyWorkerLimits<br/>Billing Limits)]
        H[(LegacyWorkerClassAssignments<br/>Class Assignments)]
        I[(WorkerClasses<br/>Class Definitions)]
    end
    
    A -->|HTTP Requests| B
    B -->|Enrichment| C
    C -->|Query/Write| D
    C -->|Query/Write| E
    C -->|Query/Write| F
    C -->|Query/Write| G
    C -->|Query/Write| H
    C -->|Query/Write| I
    
    D -.->|Referenced by| F
    E -.->|Referenced by| G
    E -.->|Referenced by| H
    I -.->|Referenced by| H
    
    style D fill:#e1f5ff
    style E fill:#e1f5ff
    style F fill:#ffe1f5
    style G fill:#ffe1f5
    style H fill:#ffe1f5
    style I fill:#ffe1f5
```

---

## ?? **Endpoint to Database Mapping**

### **?? Authentication**

| Endpoint | Method | USLDeskTop | BillingSystemDb |
|----------|--------|------------|-----------------|
| `/api/auth/login` | POST | ? None | ? None |

*In-memory credential validation only*

---

### **?? Companies**

| Endpoint | Method | USLDeskTop DB | BillingSystemDb | Operations |
|----------|--------|---------------|-----------------|------------|
| `/api/companies` | GET | ? CustomerMain<br>? CustomerPerson | ? LegacyCompanyLimits | **Read** |
| `/api/companies/paginated` | GET | ? CustomerMain<br>? CustomerPerson | ? LegacyCompanyLimits | **Read** + Pagination |
| `/api/companies/{id}` | GET | ? CustomerMain<br>? CustomerPerson | ? LegacyCompanyLimits | **Read** |
| `/api/companies` | POST | ? CustomerMain | ? LegacyCompanyLimits | **Insert** |
| `/api/companies/{id}` | PUT | ? CustomerMain | ? LegacyCompanyLimits | **Update** |
| `/api/companies/{id}` | DELETE | ? CustomerMain | ? LegacyCompanyLimits | **Soft Delete** + Delete |

---

### **?? Workers**

| Endpoint | Method | USLDeskTop DB | BillingSystemDb | Operations |
|----------|--------|---------------|-----------------|------------|
| `/api/workers` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN |
| `/api/workers/paginated` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN + Pagination |
| `/api/workers/{id}` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN |
| `/api/workers/by-company/{id}` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN |
| `/api/workers/by-company/{id}/paginated` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN + Pagination |
| `/api/workers/by-email/{email}` | GET | ? CustomerPerson<br>? CustomerMain | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments<br>? WorkerClasses | **Read** + JOIN |
| `/api/workers` | POST | ? CustomerPerson | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments | **Insert** |
| `/api/workers/{id}` | PUT | ? CustomerPerson | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments | **Update** |
| `/api/workers/{id}` | DELETE | ? CustomerPerson | ? LegacyWorkerLimits<br>? LegacyWorkerClassAssignments | **Soft Delete** + Delete |

---

### **??? Worker Classes**

| Endpoint | Method | USLDeskTop DB | BillingSystemDb | Operations |
|----------|--------|---------------|-----------------|------------|
| `/api/workerclasses` | GET | ? None | ? WorkerClasses<br>? LegacyWorkerClassAssignments | **Read** |
| `/api/workerclasses/{id}` | GET | ? None | ? WorkerClasses<br>? LegacyWorkerClassAssignments | **Read** |
| `/api/workerclasses` | POST | ? None | ? WorkerClasses | **Insert** |
| `/api/workerclasses/{id}` | PUT | ? None | ? WorkerClasses | **Update** |
| `/api/workerclasses/{id}` | DELETE | ? None | ? WorkerClasses | **Delete** (Hard) |

---

## ?? **Data Flow Diagrams**

### **Company Operations Flow**

```mermaid
sequenceDiagram
    participant C as Client
    participant API as API Controller
    participant SVC as EnrichmentService
    participant USL as USLDeskTop DB
    participant BSDb as BillingSystemDb
    
    C->>API: GET /api/companies
    API->>USL: SELECT * FROM CustomerMain
    USL-->>API: Company Data
    API->>SVC: EnrichCompaniesAsync(companies)
    SVC->>BSDb: SELECT * FROM LegacyCompanyLimits
    BSDb-->>SVC: All Limits
    SVC->>USL: SELECT * FROM CustomerPerson
    USL-->>SVC: All Workers
    SVC->>SVC: Filter & Combine in Memory
    SVC-->>API: Enriched DTOs
    API-->>C: JSON Response with Limits & Worker Counts
```

---

### **Worker Operations Flow**

```mermaid
sequenceDiagram
    participant C as Client
    participant API as API Controller
    participant SVC as EnrichmentService
    participant USL as USLDeskTop DB
    participant BSDb as BillingSystemDb
    
    C->>API: GET /api/workers
    API->>USL: SELECT * FROM CustomerPerson JOIN CustomerMain
    USL-->>API: Worker + Company Data
    API->>SVC: EnrichWorkersAsync(workers)
    SVC->>BSDb: SELECT * FROM LegacyWorkerLimits
    BSDb-->>SVC: All Limits
    SVC->>BSDb: SELECT * FROM LegacyWorkerClassAssignments JOIN WorkerClasses
    BSDb-->>SVC: All Assignments + Classes
    SVC->>SVC: Filter & Combine in Memory
    SVC-->>API: Enriched DTOs
    API-->>C: JSON Response with Limits & Classes
```

---

### **Create Worker Flow**

```mermaid
sequenceDiagram
    participant C as Client
    participant API as API Controller
    participant USL as USLDeskTop DB
    participant BSDb as BillingSystemDb
    
    C->>API: POST /api/workers<br/>{name, email, companyId, ...}
    API->>USL: Check Company Exists
    USL-->>API: ? Company Found
    API->>BSDb: Check Worker Class Exists (if provided)
    BSDb-->>API: ? Class Found
    API->>USL: Check Email Unique
    USL-->>API: ? Email Unique
    API->>USL: INSERT INTO CustomerPerson
    USL-->>API: New PersonID
    API->>BSDb: INSERT INTO LegacyWorkerLimits (if limit)
    BSDb-->>API: ? Limit Created
    API->>BSDb: INSERT INTO LegacyWorkerClassAssignments (if class)
    BSDb-->>API: ? Assignment Created
    API-->>C: 201 Created + Worker DTO
```

---

## ?? **Table Relationships**

```mermaid
erDiagram
    CustomerMain ||--o{ CustomerPerson : "has many"
    CustomerMain ||--o| LegacyCompanyLimits : "has one"
    CustomerPerson ||--o| LegacyWorkerLimits : "has one"
    CustomerPerson ||--o| LegacyWorkerClassAssignments : "has one"
    WorkerClasses ||--o{ LegacyWorkerClassAssignments : "assigned to many"
    
    CustomerMain {
        int CustomerID PK
        string CustomerName
        int CustomerType
        bool IsDelete
    }
    
    CustomerPerson {
        int PersonID PK
        int CustomerID FK
        string PersonNameFirst
        string PersonNameLast
        string PersonEmail
        bool IsBlocked
    }
    
    LegacyCompanyLimits {
        int Id PK
        int LegacyCustomerID FK
        decimal BillingLimit
    }
    
    LegacyWorkerLimits {
        int Id PK
        int LegacyPersonID FK
        decimal BillingLimit
    }
    
    LegacyWorkerClassAssignments {
        int Id PK
        int LegacyPersonID FK
        int WorkerClassId FK
    }
    
    WorkerClasses {
        int Id PK
        string Name
        decimal BillingLimit
    }
```

---

## ?? **Color Coding**

```
?? USLDeskTop Database     - Primary operational data
?? BillingSystemDb         - Billing logic & metadata
?? Read Operations         - SELECT queries
?? Write Operations        - INSERT/UPDATE/DELETE
?? Soft Delete             - UPDATE with flags
```

---

## ?? **Database Query Statistics**

### **Average Queries Per Endpoint**

| Endpoint Type | Total Queries | USLDeskTop | BillingSystemDb |
|---------------|---------------|------------|-----------------|
| **Auth Login** | 0 | 0 | 0 |
| **Get Single Company** | 3 | 2 | 1 |
| **Get All Companies** | 3 | 2 | 1 |
| **Create Company** | 2-3 | 1 | 1-2 |
| **Update Company** | 3-4 | 2 | 1-2 |
| **Delete Company** | 4 | 3 | 1 |
| **Get Single Worker** | 3 | 1 | 2 |
| **Get All Workers** | 3 | 1 | 2 |
| **Create Worker** | 3-5 | 2-3 | 1-2 |
| **Update Worker** | 5-7 | 2-3 | 3-4 |
| **Delete Worker** | 4 | 2 | 2 |
| **Get Worker Classes** | 1-2 | 0 | 1-2 |
| **Create Worker Class** | 2 | 0 | 2 |

---

## ?? **Authentication Flow**

```mermaid
sequenceDiagram
    participant C as Client
    participant A as Auth Controller
    participant M as In-Memory Store
    participant JWT as JWT Generator
    
    C->>A: POST /api/auth/login<br/>{username, password}
    A->>M: Validate Credentials
    alt Valid Credentials
        M-->>A: ? User Found
        A->>JWT: Generate Token
        JWT-->>A: JWT Token
        A-->>C: 200 OK + {token}
    else Invalid Credentials
        M-->>A: ? User Not Found
        A-->>C: 401 Unauthorized
    end
```

---

## ?? **Performance Metrics**

### **Response Time Targets**

| Operation | Target | Typical |
|-----------|--------|---------|
| GET Single | < 50ms | 20-40ms |
| GET List (< 100 items) | < 100ms | 50-80ms |
| GET List (Paginated) | < 150ms | 80-120ms |
| POST Create | < 100ms | 60-90ms |
| PUT Update | < 150ms | 80-120ms |
| DELETE | < 100ms | 60-90ms |

### **Database Load**

| Metric | Value |
|--------|-------|
| Avg Queries/Request | 3-5 |
| Concurrent Users Supported | 100+ |
| Database Connections (Pool) | 10-20 |
| Cache Hit Ratio | N/A (No caching) |

---

## ??? **Security Model**

```
???????????????????????????????????????????
?         API Request Flow                ?
???????????????????????????????????????????
                   ?
                   ?
        ????????????????????
        ? Authentication   ?  ? JWT Token Required
        ?   Middleware     ?
        ????????????????????
                   ?
                   ?
        ????????????????????
        ?  Authorization   ?  ? Role: Admin Required
        ?   Middleware     ?
        ????????????????????
                   ?
                   ?
        ????????????????????
        ?   Controller     ?
        ?   Endpoint       ?
        ????????????????????
                   ?
                   ?
        ????????????????????
        ?  Business Logic  ?
        ?   + Validation   ?
        ????????????????????
                   ?
                   ?
        ????????????????????
        ?   Database       ?
        ?   Operations     ?
        ????????????????????
```

---

## ?? **Quick Reference**

### **Need to...**

| Task | Endpoint | Method | Databases |
|------|----------|--------|-----------|
| Login | `/api/auth/login` | POST | None |
| Get all companies | `/api/companies` | GET | USL + BS |
| Search companies | `/api/companies/paginated?search=X` | GET | USL + BS |
| Create company | `/api/companies` | POST | USL + BS |
| Get all workers | `/api/workers` | GET | USL + BS |
| Search workers | `/api/workers/paginated?companyId=X` | GET | USL + BS |
| Get workers for company | `/api/workers/by-company/{id}` | GET | USL + BS |
| Create worker | `/api/workers` | POST | USL + BS |
| Get worker classes | `/api/workerclasses` | GET | BS only |
| Assign worker to class | `/api/workers/{id}` (PUT with workerClassId) | PUT | USL + BS |

**Legend**: USL = USLDeskTop, BS = BillingSystemDb

---

## ?? **Best Practices**

1. ? **Always authenticate** - Use JWT token in Authorization header
2. ? **Use pagination** - For large datasets use `/paginated` endpoints
3. ? **Handle soft deletes** - Check `IsDelete` and `IsBlocked` flags
4. ? **Validate before write** - API validates, but frontend should too
5. ? **Check relationships** - Cannot delete company with workers
6. ? **Use proper HTTP methods** - GET (read), POST (create), PUT (update), DELETE (delete)
7. ? **Handle errors gracefully** - Check status codes and error messages
8. ? **Monitor performance** - Watch for slow queries or high database load

---

**For detailed API documentation, see: `Complete_API_Database_Reference.md`**

**Status**: ? Complete & Accurate  
**Last Updated**: January 2025  
**Version**: 1.0
