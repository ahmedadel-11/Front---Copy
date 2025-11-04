# Billing System API Documentation for Frontend Development

**Version**: 1.0  
**Base URL**: `https://your-api-domain.com/api`  
**Authentication**: JWT Bearer Token  
**Content-Type**: `application/json`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Companies](#companies)
3. [Workers](#workers)
4. [Worker Classes](#worker-classes)
5. [Billing Limits](#billing-limits)
6. [Legacy Data (Read-Only)](#legacy-data-read-only)
7. [Data Synchronization](#data-synchronization)
8. [Common Data Models](#common-data-models)
9. [Error Handling](#error-handling)
10. [Common Workflows](#common-workflows)

---

## Authentication

### Login

**Endpoint**: `POST /auth/login`  
**Authentication**: None (public endpoint)  
**Description**: Authenticate user and receive JWT token

**Request**:
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response** (401 Unauthorized):
```json
"Invalid credentials"
```

**Usage**:
```javascript
// Store token in localStorage/sessionStorage
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin' })
});
const { token } = await response.json();
localStorage.setItem('authToken', token);

// Use token in subsequent requests
const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
};
```

**Default Credentials**:
- Username: `admin` / Password: `admin`
- Username: `superuser` / Password: `supersecret`

---

## Companies

### Get All Companies

**Endpoint**: `GET /companies`  
**Authentication**: Required  
**Description**: Retrieve list of all companies

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "US Legalization LLC",
    "billingLimit": 1000.00,
    "workerCount": 5
  },
  {
    "id": 2,
    "name": "Acme Corporation",
    "billingLimit": 5000.00,
    "workerCount": 12
  }
]
```

**Example**:
```javascript
const companies = await fetch('/api/companies', {
  headers: { 'Authorization': `Bearer ${token}` }
}).then(r => r.json());
```

---

### Get Company by ID

**Endpoint**: `GET /companies/{id}`  
**Authentication**: Required  
**Description**: Retrieve a specific company

**Parameters**:
- `id` (path, integer, required): Company ID

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "US Legalization LLC",
  "billingLimit": 1000.00,
  "workerCount": 5
}
```

**Error Response** (404 Not Found):
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.4",
  "title": "Not Found",
  "status": 404
}
```

---

### Create Company

**Endpoint**: `POST /companies`  
**Authentication**: Required  
**Description**: Create a new company

**Request**:
```json
{
  "name": "New Company LLC",
  "billingLimit": 2500.00
}
```

**Response** (201 Created):
```json
{
  "id": 3,
  "name": "New Company LLC",
  "billingLimit": 2500.00,
  "workerCount": 0
}
```

**Headers**:
```
Location: /api/companies/3
```

**Validation Rules**:
- `name`: Required, non-empty string
- `billingLimit`: Optional, positive decimal or null

**Error Response** (400 Bad Request):
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "name": ["The name field is required."]
  }
}
```

---

### Update Company

**Endpoint**: `PUT /companies/{id}`  
**Authentication**: Required  
**Description**: Update an existing company

**Parameters**:
- `id` (path, integer, required): Company ID

**Request**:
```json
{
  "name": "Updated Company Name",
  "billingLimit": 3000.00
}
```

**Response** (204 No Content): Empty body

**Error Response** (404 Not Found): Company not found

---

### Delete Company

**Endpoint**: `DELETE /companies/{id}`  
**Authentication**: Required  
**Description**: Delete a company (only if no workers assigned)

**Parameters**:
- `id` (path, integer, required): Company ID

**Response** (204 No Content): Empty body

**Error Response** (400 Bad Request):
```json
"Cannot delete company that has workers. Please reassign or remove workers first."
```

---

## Workers

### Get All Workers

**Endpoint**: `GET /workers`  
**Authentication**: Required  
**Description**: Retrieve list of all workers with company and class information

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@uslegalization.com",
    "billingLimit": 500.00,
    "companyId": 1,
    "companyName": "US Legalization LLC",
    "workerClassId": 1,
    "workerClassName": "Verification Team"
  },
  {
    "id": 2,
    "name": "Bob Smith",
    "email": "bob@uslegalization.com",
    "billingLimit": 300.00,
    "companyId": 1,
    "companyName": "US Legalization LLC",
    "workerClassId": null,
    "workerClassName": null
  }
]
```

---

### Get Worker by ID

**Endpoint**: `GET /workers/{id}`  
**Authentication**: Required  
**Description**: Retrieve a specific worker

**Parameters**:
- `id` (path, integer, required): Worker ID

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@uslegalization.com",
  "billingLimit": 500.00,
  "companyId": 1,
  "companyName": "US Legalization LLC",
  "workerClassId": 1,
  "workerClassName": "Verification Team"
}
```

---

### Get Workers by Company

**Endpoint**: `GET /workers/by-company/{companyId}`  
**Authentication**: Required  
**Description**: Retrieve all workers for a specific company

**Parameters**:
- `companyId` (path, integer, required): Company ID

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@uslegalization.com",
    "billingLimit": 500.00,
    "companyId": 1,
    "companyName": "US Legalization LLC",
    "workerClassId": 1,
    "workerClassName": "Verification Team"
  }
]
```

---

### Get Worker by Email

**Endpoint**: `GET /workers/by-email/{email}`  
**Authentication**: Required  
**Description**: Retrieve worker by email address

**Parameters**:
- `email` (path, string, required): Worker email (URL encoded)

**Example**: `/workers/by-email/alice%40uslegalization.com`

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@uslegalization.com",
  "billingLimit": 500.00,
  "companyId": 1,
  "companyName": "US Legalization LLC",
  "workerClassId": 1,
  "workerClassName": "Verification Team"
}
```

---

### Create Worker

**Endpoint**: `POST /workers`  
**Authentication**: Required  
**Description**: Create a new worker

**Request**:
```json
{
  "name": "Charlie Davis",
  "email": "charlie@example.com",
  "billingLimit": 750.00,
  "companyId": 1,
  "workerClassId": 2
}
```

**Response** (201 Created):
```json
{
  "id": 3,
  "name": "Charlie Davis",
  "email": "charlie@example.com",
  "billingLimit": 750.00,
  "companyId": 1,
  "companyName": "US Legalization LLC",
  "workerClassId": 2,
  "workerClassName": "Senior Team"
}
```

**Validation Rules**:
- `name`: Required, non-empty string
- `email`: Required, valid email format, unique
- `billingLimit`: Optional, positive decimal or null
- `companyId`: Required, must reference existing company
- `workerClassId`: Optional, must reference existing worker class if provided

**Error Response** (400 Bad Request):
```json
"A worker with this email already exists."
```

or

```json
"Company does not exist."
```

or

```json
"Worker class does not exist."
```

---

### Update Worker

**Endpoint**: `PUT /workers/{id}`  
**Authentication**: Required  
**Description**: Update an existing worker

**Parameters**:
- `id` (path, integer, required): Worker ID

**Request**:
```json
{
  "name": "Alice Johnson Updated",
  "email": "alice.updated@uslegalization.com",
  "billingLimit": 600.00,
  "companyId": 1,
  "workerClassId": 2
}
```

**Response** (204 No Content): Empty body

**Error Responses**:
- 404 Not Found: Worker not found
- 400 Bad Request: Validation errors (duplicate email, invalid references)

---

### Delete Worker

**Endpoint**: `DELETE /workers/{id}`  
**Authentication**: Required  
**Description**: Delete a worker

**Parameters**:
- `id` (path, integer, required): Worker ID

**Response** (204 No Content): Empty body

**Error Response** (404 Not Found): Worker not found

---

## Worker Classes

### Get All Worker Classes

**Endpoint**: `GET /workerclasses`  
**Authentication**: Required  
**Description**: Retrieve list of all worker classes

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Verification Team",
    "billingLimit": 200.00,
    "workerCount": 3
  },
  {
    "id": 2,
    "name": "Senior Team",
    "billingLimit": 800.00,
    "workerCount": 2
  }
]
```

---

### Get Worker Class by ID

**Endpoint**: `GET /workerclasses/{id}`  
**Authentication**: Required  
**Description**: Retrieve a specific worker class

**Parameters**:
- `id` (path, integer, required): Worker class ID

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "Verification Team",
  "billingLimit": 200.00,
  "workerCount": 3
}
```

---

### Create Worker Class

**Endpoint**: `POST /workerclasses`  
**Authentication**: Required  
**Description**: Create a new worker class

**Request**:
```json
{
  "name": "Processing Team",
  "billingLimit": 400.00
}
```

**Response** (201 Created):
```json
{
  "id": 3,
  "name": "Processing Team",
  "billingLimit": 400.00,
  "workerCount": 0
}
```

**Validation Rules**:
- `name`: Required, non-empty string, unique
- `billingLimit`: Optional, positive decimal or null

**Error Response** (400 Bad Request):
```json
"A worker class with this name already exists."
```

---

### Update Worker Class

**Endpoint**: `PUT /workerclasses/{id}`  
**Authentication**: Required  
**Description**: Update an existing worker class

**Parameters**:
- `id` (path, integer, required): Worker class ID

**Request**:
```json
{
  "name": "Updated Team Name",
  "billingLimit": 450.00
}
```

**Response** (204 No Content): Empty body

**Error Responses**:
- 404 Not Found: Worker class not found
- 400 Bad Request: Duplicate name

---

### Delete Worker Class

**Endpoint**: `DELETE /workerclasses/{id}`  
**Authentication**: Required  
**Description**: Delete a worker class (only if no workers assigned)

**Parameters**:
- `id` (path, integer, required): Worker class ID

**Response** (204 No Content): Empty body

**Error Response** (400 Bad Request):
```json
"Cannot delete worker class that has workers assigned to it. Please reassign or remove workers first."
```

---

## Billing Limits

The billing limit system uses a **3-tier priority hierarchy**:
1. ?? **Worker Class Limit** (Highest Priority)
2. ?? **Individual Worker Limit** (Medium Priority)
3. ?? **Company Limit** (Lowest Priority / Fallback)

### Get Company Limit by ID

**Endpoint**: `GET /limit/company/id/{id}`  
**Authentication**: Required  
**Description**: Retrieve billing limit for a company

**Parameters**:
- `id` (path, integer, required): Company ID

**Response** (200 OK):
```json
{
  "scope": "Company",
  "billingLimit": 1000.00,
  "identifier": "US Legalization LLC"
}
```

---

### Get Company Limit by Name

**Endpoint**: `GET /limit/company/name/{name}`  
**Authentication**: Required  
**Description**: Retrieve billing limit for a company by name

**Parameters**:
- `name` (path, string, required): Company name (URL encoded)

**Response** (200 OK):
```json
{
  "scope": "Company",
  "billingLimit": 1000.00,
  "identifier": "US Legalization LLC"
}
```

---

### Get Worker Limit by ID

**Endpoint**: `GET /limit/worker/id/{id}`  
**Authentication**: Required  
**Description**: Retrieve effective billing limit for a worker (resolved using 3-tier system)

**Parameters**:
- `id` (path, integer, required): Worker ID

**Response** (200 OK):
```json
{
  "scope": "Class",
  "billingLimit": 200.00,
  "identifier": "Verification Team"
}
```

**Possible scope values**:
- `"Class"`: Worker class limit is effective (highest priority)
- `"Worker"`: Individual worker limit is effective (medium priority)
- `"Company"`: Company limit is effective (fallback)

---

### Get Worker Limit by Email

**Endpoint**: `GET /limit/worker/email/{email}`  
**Authentication**: Required  
**Description**: Retrieve effective billing limit for a worker by email

**Parameters**:
- `email` (path, string, required): Worker email (URL encoded)

**Response** (200 OK):
```json
{
  "scope": "Worker",
  "billingLimit": 500.00,
  "identifier": "alice@uslegalization.com"
}
```

---

### Get Worker Limit Breakdown by ID

**Endpoint**: `GET /limit/worker/id/{id}/breakdown`  
**Authentication**: Required  
**Description**: Retrieve detailed breakdown of all available limits and priority resolution

**Parameters**:
- `id` (path, integer, required): Worker ID

**Response** (200 OK):
```json
{
  "workerId": 1,
  "workerName": "Alice Johnson",
  "workerEmail": "alice@uslegalization.com",
  "workerIndividualLimit": 500.00,
  "workerClassLimit": 200.00,
  "workerClassName": "Verification Team",
  "companyLimit": 1000.00,
  "companyName": "US Legalization LLC",
  "effectiveLimit": 200.00,
  "effectiveLimitScope": "Class",
  "effectiveLimitSource": "Verification Team",
  "priorityExplanation": "Worker is assigned to class 'Verification Team' which has a billing limit of $200.00. Class limits have the highest priority and override individual worker limits."
}
```

**Use Case**: Display to users why a specific limit applies

---

### Get Worker Limit Breakdown by Email

**Endpoint**: `GET /limit/worker/email/{email}/breakdown`  
**Authentication**: Required  
**Description**: Retrieve detailed limit breakdown by email

**Parameters**:
- `email` (path, string, required): Worker email (URL encoded)

**Response**: Same as breakdown by ID

---

### Get All Workers Limit Breakdown

**Endpoint**: `GET /limit/workers/all/breakdown`  
**Authentication**: Required  
**Description**: Retrieve limit breakdown for all workers in the system

**Response** (200 OK):
```json
[
  {
    "workerId": 1,
    "workerName": "Alice Johnson",
    "workerEmail": "alice@uslegalization.com",
    "workerIndividualLimit": 500.00,
    "workerClassLimit": 200.00,
    "workerClassName": "Verification Team",
    "companyLimit": 1000.00,
    "companyName": "US Legalization LLC",
    "effectiveLimit": 200.00,
    "effectiveLimitScope": "Class",
    "effectiveLimitSource": "Verification Team",
    "priorityExplanation": "..."
  },
  {
    "workerId": 2,
    "workerName": "Bob Smith",
    "workerEmail": "bob@uslegalization.com",
    "workerIndividualLimit": 300.00,
    "workerClassLimit": null,
    "workerClassName": null,
    "companyLimit": 1000.00,
    "companyName": "US Legalization LLC",
    "effectiveLimit": 300.00,
    "effectiveLimitScope": "Worker",
    "effectiveLimitSource": "bob@uslegalization.com",
    "priorityExplanation": "..."
  }
]
```

**Use Case**: Dashboard showing all workers and their effective limits

---

### Validate Billing Amount

**Endpoint**: `POST /limit/worker/id/{id}/validate`  
**Authentication**: Required  
**Description**: Validate if a proposed billing amount is within worker's effective limit

**Parameters**:
- `id` (path, integer, required): Worker ID

**Request**:
```json
450.50
```
(Raw decimal value in request body)

**Response - Within Limit** (200 OK):
```json
{
  "isValid": true,
  "message": "Amount $450.50 is within limit of $500.00 (Worker)",
  "effectiveLimit": 500.00,
  "proposedAmount": 450.50,
  "excessAmount": 0
}
```

**Response - Exceeds Limit** (200 OK):
```json
{
  "isValid": false,
  "message": "Amount $750.50 exceeds limit of $500.00 (Worker)",
  "effectiveLimit": 500.00,
  "proposedAmount": 750.50,
  "excessAmount": 250.50
}
```

**Response - No Limit Defined** (200 OK):
```json
{
  "isValid": true,
  "message": "No billing limit defined - operation allowed",
  "effectiveLimit": null,
  "proposedAmount": 1000.00,
  "excessAmount": 0
}
```

**Use Case**: Validate before submitting invoice/charge

**Example**:
```javascript
const validation = await fetch(`/api/limit/worker/id/1/validate`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(450.50)
}).then(r => r.json());

if (!validation.isValid) {
  alert(`Amount exceeds limit by $${validation.excessAmount}`);
}
```

---

### Get Priority System Documentation

**Endpoint**: `GET /limit/priority-system`  
**Authentication**: Required  
**Description**: Retrieve documentation about the 3-tier priority system

**Response** (200 OK):
```json
{
  "title": "3-Tier Billing Limit Priority System",
  "description": "The system uses a hierarchical approach to determine effective billing limits for workers",
  "tiers": [
    {
      "priority": 1,
      "name": "Worker Class Limit",
      "icon": "??",
      "description": "Highest Priority - Applied when worker is assigned to a class with a defined billing limit",
      "useCase": "Enables standardized limits across role categories",
      "example": "All 'Senior Consultants' get $5,000/month limit"
    },
    {
      "priority": 2,
      "name": "Individual Worker Limit",
      "icon": "??",
      "description": "Medium Priority - Applied when worker has no class assignment OR assigned class has no limit",
      "useCase": "Allows personalized limits for specific workers",
      "example": "Star performer gets $7,500/month individual limit"
    },
    {
      "priority": 3,
      "name": "Company Limit",
      "icon": "??",
      "description": "Lowest Priority (Fallback) - Applied when no other limits are defined",
      "useCase": "Ensures every worker has some limit",
      "example": "Company default of $3,000/month for all workers"
    }
  ],
  "exampleScenario": {
    "worker": "John Smith",
    "workerIndividualLimit": 7500.00,
    "workerClass": "Senior Consultant",
    "workerClassLimit": 5000.00,
    "company": "ACME Corp",
    "companyLimit": 3000.00,
    "result": {
      "effectiveLimit": 5000.00,
      "reason": "Class limit takes priority over individual limit",
      "scope": "Class"
    }
  }
}
```

---

## Legacy Data (Read-Only)

Access to the legacy USLDeskTop database for reading historical company and worker (CustomerPerson) data.

### Get Legacy Companies (Paginated)

**Endpoint**: `GET /legacy/companies`  
**Authentication**: Required  
**Description**: Retrieve paginated list of legacy companies from old database

**Query Parameters**:
- `search` (string, optional): Filter by company name (partial match)
- `pageNumber` (integer, optional, default: 1): Page number (min: 1)
- `pageSize` (integer, optional, default: 20): Items per page (min: 1, max: 200)

**Example**: `/legacy/companies?search=Acme&pageNumber=1&pageSize=20`

**Response** (200 OK):
```json
{
  "data": [
    {
      "customerID": 123,
      "customerName": "Acme Corporation",
      "customerType": 1,
      "notes": "Legacy customer notes"
    },
    {
      "customerID": 456,
      "customerName": "Acme Industries",
      "customerType": 1,
      "notes": null
    }
  ],
  "totalCount": 45,
  "pageNumber": 1,
  "pageSize": 20,
  "totalPages": 3,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

**Field Notes**:
- `customerType`: 0 = Individual, 1 = Company
- Legacy data may have null fields

---

### Get Legacy Company by ID

**Endpoint**: `GET /legacy/companies/{customerId}`  
**Authentication**: Required  
**Description**: Retrieve a specific legacy company

**Parameters**:
- `customerId` (path, integer, required): Legacy CustomerID

**Response** (200 OK):
```json
{
  "customerID": 123,
  "customerName": "Acme Corporation",
  "customerType": 1,
  "notes": "Legacy customer notes"
}
```

**Error Response** (404 Not Found): Company not found or deleted

---

### Get Legacy Workers (Paginated)

**Endpoint**: `GET /legacy/workers`  
**Authentication**: Required  
**Description**: Retrieve paginated list of legacy workers (CustomerPerson) from old database

**Query Parameters**:
- `customerId` (integer, optional): Filter by company ID
- `email` (string, optional): Filter by exact email match
- `includeBlocked` (boolean, optional, default: false): Include blocked workers
- `pageNumber` (integer, optional, default: 1): Page number
- `pageSize` (integer, optional, default: 20): Items per page (max: 200)

**Example**: `/legacy/workers?customerId=123&email=john@acme.com&includeBlocked=false&pageNumber=1&pageSize=20`

**Response** (200 OK):
```json
{
  "data": [
    {
      "personID": 789,
      "customerID": 123,
      "fullName": "John Smith",
      "personEmail": "john@acme.com",
      "personBillingEmail": "billing@acme.com",
      "personBalance": 150.00,
      "isBlocked": false
    }
  ],
  "totalCount": 15,
  "pageNumber": 1,
  "pageSize": 20,
  "totalPages": 1,
  "hasNextPage": false,
  "hasPreviousPage": false
}
```

---

### Get Legacy Workers by Company

**Endpoint**: `GET /legacy/companies/{customerId}/workers`  
**Authentication**: Required  
**Description**: Retrieve all legacy workers for a specific company

**Parameters**:
- `customerId` (path, integer, required): Legacy CustomerID

**Query Parameters**:
- `includeBlocked` (boolean, optional, default: false): Include blocked workers
- `pageNumber` (integer, optional, default: 1): Page number
- `pageSize` (integer, optional, default: 20): Items per page

**Example**: `/legacy/companies/123/workers?includeBlocked=false&pageNumber=1&pageSize=20`

**Response**: Same format as Get Legacy Workers

---

## Data Synchronization

### Sync Legacy Data to New Database

**Endpoint**: `POST /sync/legacy`  
**Authentication**: Required (Admin only)  
**Description**: Import legacy companies and workers into the new billing system with configured limits and classes

**Query Parameters**:
- `companyId` (integer, optional): Sync only a specific legacy company (incremental sync)

**Examples**:
- Full sync: `POST /sync/legacy`
- Single company: `POST /sync/legacy?companyId=123`

**Response** (200 OK):
```json
{
  "companiesCreated": 15,
  "companiesUpdated": 5,
  "workersCreated": 48,
  "workersUpdated": 12
}
```

**Process**:
1. Reads active companies (not deleted) from legacy DB
2. Filters non-blocked workers (CustomerPerson)
3. Creates/updates companies in new DB with configured `DefaultCompanyLimit`
4. Creates/updates workers with configured `DefaultWorkerLimit`
5. Assigns workers to configured `WorkerClassName` class
6. If class doesn't exist, creates it with `DefaultWorkerClassLimit`

**Configuration** (in appsettings.json):
```json
{
  "LegacySync": {
    "DefaultCompanyLimit": 1000,
    "DefaultWorkerLimit": 300,
    "WorkerClassName": "Legacy Import",
    "DefaultWorkerClassLimit": 200
  }
}
```

**Matching Strategy**:
- Companies matched by name (case-insensitive)
- Workers matched by email first, then by name within company
- Existing records are updated (idempotent)
- Billing limits set during sync are **not** overwritten on re-sync

**Use Cases**:
- Initial data migration
- Periodic sync to add new legacy customers
- Single company import for testing

**Warning**: This operation modifies the new database. Ensure proper authorization.

---

## Common Data Models

### CompanyDto
```typescript
interface CompanyDto {
  id: number;
  name: string;
  billingLimit: number | null;
  workerCount: number;
}
```

### WorkerDto
```typescript
interface WorkerDto {
  id: number;
  name: string;
  email: string;
  billingLimit: number | null;
  companyId: number;
  companyName: string;
  workerClassId: number | null;
  workerClassName: string | null;
}
```

### WorkerClassDto
```typescript
interface WorkerClassDto {
  id: number;
  name: string;
  billingLimit: number | null;
  workerCount: number;
}
```

### LimitResult
```typescript
interface LimitResult {
  scope: "Company" | "Worker" | "Class";
  billingLimit: number | null;
  identifier: string | null; // Company name, worker email, or class name
}
```

### WorkerLimitBreakdown
```typescript
interface WorkerLimitBreakdown {
  workerId: number;
  workerName: string;
  workerEmail: string;
  workerIndividualLimit: number | null;
  workerClassLimit: number | null;
  workerClassName: string | null;
  companyLimit: number | null;
  companyName: string;
  effectiveLimit: number | null;
  effectiveLimitScope: "Class" | "Worker" | "Company";
  effectiveLimitSource: string | null;
  priorityExplanation: string;
}
```

### LimitValidationResult
```typescript
interface LimitValidationResult {
  isValid: boolean;
  message: string;
  effectiveLimit: number | null;
  proposedAmount: number;
  excessAmount: number;
}
```

### PaginatedResult<T>
```typescript
interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
```

### LegacyCompanyDto
```typescript
interface LegacyCompanyDto {
  customerID: number;
  customerName: string;
  customerType: number; // 0 = Individual, 1 = Company
  notes: string | null;
}
```

### LegacyWorkerDto
```typescript
interface LegacyWorkerDto {
  personID: number;
  customerID: number;
  fullName: string;
  personEmail: string | null;
  personBillingEmail: string | null;
  personBalance: number;
  isBlocked: boolean;
}
```

---

## Error Handling

### Standard HTTP Status Codes

- **200 OK**: Successful GET/POST with response body
- **201 Created**: Resource successfully created
- **204 No Content**: Successful PUT/DELETE with no response body
- **400 Bad Request**: Validation errors, business rule violations
- **401 Unauthorized**: Missing or invalid JWT token
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

### Error Response Format

**Validation Error** (400):
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "name": ["The name field is required."],
    "email": ["The email field must be a valid email address."]
  }
}
```

**Business Rule Error** (400):
```json
"Cannot delete company that has workers. Please reassign or remove workers first."
```

**Not Found** (404):
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.4",
  "title": "Not Found",
  "status": 404
}
```

**Unauthorized** (401):
```json
{
  "type": "https://tools.ietf.org/html/rfc7235#section-3.1",
  "title": "Unauthorized",
  "status": 401
}
```

### Error Handling Best Practices

```javascript
async function apiCall(url, options) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      if (response.status === 401) {
        // Redirect to login
        window.location.href = '/login';
        return;
      }
      
      const error = await response.json();
      
      if (response.status === 400) {
        // Handle validation errors
        if (error.errors) {
          // Multiple field errors
          Object.entries(error.errors).forEach(([field, messages]) => {
            console.error(`${field}: ${messages.join(', ')}`);
          });
        } else {
          // Single error message
          console.error(error);
        }
      }
      
      throw new Error(error.title || error || 'API Error');
    }
    
    // Handle 204 No Content
    if (response.status === 204) {
      return null;
    }
    
    return await response.json();
  } catch (err) {
    console.error('API call failed:', err);
    throw err;
  }
}
```

---

## Common Workflows

### Workflow 1: User Login and Setup

```javascript
// 1. Login
const { token } = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin' })
}).then(r => r.json());

localStorage.setItem('authToken', token);

// 2. Set up auth header for all requests
const authHeaders = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
};

// 3. Load initial data
const companies = await fetch('/api/companies', { 
  headers: authHeaders 
}).then(r => r.json());

const workers = await fetch('/api/workers', { 
  headers: authHeaders 
}).then(r => r.json());

const workerClasses = await fetch('/api/workerclasses', { 
  headers: authHeaders 
}).then(r => r.json());
```

---

### Workflow 2: Create Company with Workers

```javascript
// 1. Create company
const company = await fetch('/api/companies', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({
    name: 'New Company LLC',
    billingLimit: 5000
  })
}).then(r => r.json());

// 2. Create worker class (optional)
const workerClass = await fetch('/api/workerclasses', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({
    name: 'Standard Team',
    billingLimit: 500
  })
}).then(r => r.json());

// 3. Create workers
const worker1 = await fetch('/api/workers', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@newcompany.com',
    billingLimit: 600,
    companyId: company.id,
    workerClassId: workerClass.id
  })
}).then(r => r.json());

const worker2 = await fetch('/api/workers', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({
    name: 'Jane Smith',
    email: 'jane@newcompany.com',
    billingLimit: null, // Will use class or company limit
    companyId: company.id,
    workerClassId: workerClass.id
  })
}).then(r => r.json());
```

---

### Workflow 3: Check Worker Billing Limit Before Charge

```javascript
// 1. Get worker by email
const worker = await fetch(`/api/workers/by-email/${encodeURIComponent('john@newcompany.com')}`, {
  headers: authHeaders
}).then(r => r.json());

// 2. Get limit breakdown to show user
const breakdown = await fetch(`/api/limit/worker/id/${worker.id}/breakdown`, {
  headers: authHeaders
}).then(r => r.json());

console.log(`Effective limit: $${breakdown.effectiveLimit}`);
console.log(`Reason: ${breakdown.priorityExplanation}`);

// 3. Validate proposed charge amount
const proposedAmount = 450.00;
const validation = await fetch(`/api/limit/worker/id/${worker.id}/validate`, {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify(proposedAmount)
}).then(r => r.json());

if (validation.isValid) {
  console.log('? Charge approved');
  // Proceed with billing
} else {
  console.error(`? Charge exceeds limit by $${validation.excessAmount}`);
  // Show error to user
}
```

---

### Workflow 4: Browse Legacy Data and Import

```javascript
// 1. Search legacy companies
const legacyCompanies = await fetch('/api/legacy/companies?search=Acme&pageNumber=1&pageSize=20', {
  headers: authHeaders
}).then(r => r.json());

console.log(`Found ${legacyCompanies.totalCount} legacy companies`);

// 2. View workers for a legacy company
const legacyWorkers = await fetch(`/api/legacy/companies/${legacyCompanies.data[0].customerID}/workers?pageNumber=1&pageSize=50`, {
  headers: authHeaders
}).then(r => r.json());

console.log(`Company has ${legacyWorkers.totalCount} workers`);

// 3. Import specific company to new system
const syncResult = await fetch(`/api/sync/legacy?companyId=${legacyCompanies.data[0].customerID}`, {
  method: 'POST',
  headers: authHeaders
}).then(r => r.json());

console.log(`Imported: ${syncResult.companiesCreated} companies, ${syncResult.workersCreated} workers`);

// 4. Verify import
const newCompanies = await fetch('/api/companies', {
  headers: authHeaders
}).then(r => r.json());

const importedCompany = newCompanies.find(c => c.name === legacyCompanies.data[0].customerName);
console.log(`Imported company ID: ${importedCompany.id}`);
```

---

### Workflow 5: Update Worker and Recalculate Limits

```javascript
// 1. Get worker
const worker = await fetch('/api/workers/1', {
  headers: authHeaders
}).then(r => r.json());

// 2. Update worker (change class or individual limit)
await fetch(`/api/workers/${worker.id}`, {
  method: 'PUT',
  headers: authHeaders,
  body: JSON.stringify({
    ...worker,
    workerClassId: 2, // Assign to different class
    billingLimit: 800 // Update individual limit
  })
});

// 3. Get new effective limit
const newLimit = await fetch(`/api/limit/worker/id/${worker.id}`, {
  headers: authHeaders
}).then(r => r.json());

console.log(`New effective limit: $${newLimit.billingLimit} (${newLimit.scope})`);

// 4. Get detailed breakdown
const breakdown = await fetch(`/api/limit/worker/id/${worker.id}/breakdown`, {
  headers: authHeaders
}).then(r => r.json());

console.log(breakdown.priorityExplanation);
```

---

### Workflow 6: Dashboard - Show All Workers with Effective Limits

```javascript
// Get all workers with limit breakdown
const allBreakdowns = await fetch('/api/limit/workers/all/breakdown', {
  headers: authHeaders
}).then(r => r.json());

// Group by company
const byCompany = allBreakdowns.reduce((acc, worker) => {
  if (!acc[worker.companyName]) {
    acc[worker.companyName] = [];
  }
  acc[worker.companyName].push(worker);
  return acc;
}, {});

// Display in UI
Object.entries(byCompany).forEach(([companyName, workers]) => {
  console.log(`\n${companyName}:`);
  workers.forEach(w => {
    const limitIcon = w.effectiveLimitScope === 'Class' ? '??' :
                      w.effectiveLimitScope === 'Worker' ? '??' : '??';
    console.log(`  ${limitIcon} ${w.workerName}: $${w.effectiveLimit} (${w.effectiveLimitScope})`);
  });
});
```

---

## Quick Reference

### Base URLs
```
Production: https://api.yourdomain.com/api
Development: https://localhost:7000/api
```

### Authentication Header
```javascript
{
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

### Common Endpoints
```
Login:              POST   /auth/login
Companies:          GET    /companies
                    POST   /companies
                    PUT    /companies/{id}
                    DELETE /companies/{id}
Workers:            GET    /workers
                    GET    /workers/by-company/{companyId}
                    GET    /workers/by-email/{email}
                    POST   /workers
                    PUT    /workers/{id}
Limits:             GET    /limit/worker/email/{email}
                    GET    /limit/worker/id/{id}/breakdown
                    POST   /limit/worker/id/{id}/validate
Legacy:             GET    /legacy/companies?search=&pageNumber=&pageSize=
                    GET    /legacy/workers?customerId=&email=
Sync:               POST   /sync/legacy?companyId=
```

### HTTP Methods Summary
- **GET**: Retrieve data
- **POST**: Create new resource or perform action
- **PUT**: Update existing resource
- **DELETE**: Remove resource

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024 | Initial API documentation |

---

## Support

For API issues or questions:
1. Check error response messages
2. Verify JWT token validity
3. Ensure request format matches documentation
4. Check server logs for detailed error information

---

**End of API Documentation**
