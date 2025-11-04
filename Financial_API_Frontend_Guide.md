# Financial API - Frontend Integration Guide

## Overview

The Financial API provides comprehensive financial data for companies and workers, including invoices, payments, aging reports, and financial dashboards. All endpoints require JWT Bearer token authentication.

**Base URL**: `https://localhost:7230/api/Financial`

**Authentication**: All endpoints require `Authorization: Bearer {token}` header

---

## Table of Contents

1. [Worker Financial Endpoints](#worker-financial-endpoints)
2. [Company Financial Endpoints](#company-financial-endpoints)
3. [Invoice Endpoints](#invoice-endpoints)
4. [Payment Endpoints](#payment-endpoints)
5. [Reports & Dashboard](#reports--dashboard)
6. [Data Models](#data-models)
7. [Error Handling](#error-handling)
8. [Frontend Implementation Examples](#frontend-implementation-examples)

---

## Worker Financial Endpoints

### 1. Get Worker Financial Summary by ID

**Endpoint**: `GET /api/Financial/worker/id/{personId}`

**Description**: Retrieve comprehensive financial summary for a specific worker including invoices, payments, aging analysis, and payment history.

**Parameters**:
- `personId` (path, required): Worker's PersonID
- `fromDate` (query, optional): Start date filter (YYYY-MM-DD)
- `toDate` (query, optional): End date filter (YYYY-MM-DD)

**Request Example**:
```http
GET /api/Financial/worker/id/2625?fromDate=2024-01-01&toDate=2024-12-31
Authorization: Bearer {token}
```

**Response Example**:
```json
{
  "personID": 2625,
  "personName": "John Doe",
  "personEmail": "john.doe@example.com",
  "customerID": 18279,
  "customerName": "ABC Company",
  "customerType": 1,
  "currentBalance": 5000.00,
  "personBalance": 5000.00,
  "totalInvoiceCount": 25,
  "paidInvoiceCount": 15,
  "unpaidInvoiceCount": 5,
  "partiallyPaidInvoiceCount": 5,
  "totalInvoiced": 50000.00,
  "totalPaid": 45000.00,
  "totalDue": 5000.00,
  "creditCardPayments": 30000.00,
  "checkPayments": 10000.00,
  "wirePayments": 5000.00,
  "moneyOrderPayments": 0.00,
  "firstInvoiceDate": "2024-01-15T00:00:00",
  "lastInvoiceDate": "2024-12-10T00:00:00",
  "lastPaymentDate": "2024-12-05T00:00:00",
  "due0to30Days": 2000.00,
  "due31to60Days": 1500.00,
  "due61to90Days": 1000.00,
  "dueOver90Days": 500.00,
  "averageInvoiceAmount": 2000.00,
  "averagePaymentAmount": 2250.00,
  "daysSinceLastInvoice": 5,
  "daysSinceLastPayment": 10,
  "isBlocked": false,
  "hasOverdueInvoices": true
}
```

**Status Codes**:
- `200 OK`: Success
- `404 Not Found`: Worker not found
- `500 Internal Server Error`: Server error

---

### 2. Get Worker Financial Summary by Email

**Endpoint**: `GET /api/Financial/worker/email/{email}`

**Description**: Same as above but lookup by email address.

**Parameters**:
- `email` (path, required): Worker's email address
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/worker/email/john.doe@example.com?fromDate=2024-01-01
Authorization: Bearer {token}
```

**Response**: Same as Worker Financial Summary by ID

---

### 3. Get Worker Invoices

**Endpoint**: `GET /api/Financial/worker/{personId}/invoices`

**Description**: Get detailed list of all invoices for a specific worker.

**Parameters**:
- `personId` (path, required): Worker's PersonID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/worker/2625/invoices?fromDate=2024-01-01&toDate=2024-12-31
Authorization: Bearer {token}
```

**Response Example**:
```json
[
  {
    "invoice_ID": 12345,
    "invoice_NO": "INV-2024-001",
    "personID": 2625,
    "personName": "John Doe",
    "personEmail": "john.doe@example.com",
    "customerID": 18279,
    "customerName": "ABC Company",
    "inDate": "2024-01-15T00:00:00",
    "outDate": null,
    "status": 0,
    "statusName": null,
    "total": 2500.00,
    "balance": 500.00,
    "paidAmount": 2000.00,
    "payments": [
      {
        "paymentID": 5001,
        "paymentType": "Credit Card",
        "amount": 2000.00,
        "paymentDate": "2024-01-20T00:00:00",
        "referenceNumber": "TXN12345",
        "cardType": "Visa",
        "bankName": null
      }
    ],
    "documentCount": 5,
    "countryCount": 2,
    "daysOld": 335,
    "isOverdue": true
  }
]
```

---

### 4. Get Worker Payments

**Endpoint**: `GET /api/Financial/worker/{personId}/payments`

**Description**: Get all payment transactions for a specific worker.

**Parameters**:
- `personId` (path, required): Worker's PersonID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/worker/2625/payments?fromDate=2024-01-01
Authorization: Bearer {token}
```

**Response Example**:
```json
[
  {
    "paymentID": 5001,
    "paymentType": "Credit Card",
    "amount": 2000.00,
    "paymentDate": "2024-01-20T14:30:00",
    "referenceNumber": "TXN12345",
    "cardType": "Visa",
    "bankName": null
  },
  {
    "paymentID": 5002,
    "paymentType": "Check",
    "amount": 1500.00,
    "paymentDate": "2024-02-15T10:00:00",
    "referenceNumber": "CHK-456789",
    "cardType": null,
    "bankName": "Wells Fargo"
  }
]
```

---

### 5. Get Worker Payment History

**Endpoint**: `GET /api/Financial/worker/{personId}/payment-history`

**Description**: Get payment history summary with statistics.

**Parameters**:
- `personId` (path, required): Worker's PersonID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/worker/2625/payment-history
Authorization: Bearer {token}
```

**Response Example**:
```json
{
  "personID": 2625,
  "personName": "John Doe",
  "customerID": 18279,
  "customerName": "ABC Company",
  "payments": [
    {
      "paymentID": 5001,
      "paymentType": "Credit Card",
      "amount": 2000.00,
      "paymentDate": "2024-01-20T14:30:00",
      "referenceNumber": "TXN12345",
      "cardType": "Visa",
      "bankName": null
    }
  ],
  "totalPaid": 45000.00,
  "firstPaymentDate": "2024-01-20T14:30:00",
  "lastPaymentDate": "2024-12-05T09:15:00"
}
```

---

## Company Financial Endpoints

### 6. Get Company Financial Summary

**Endpoint**: `GET /api/Financial/company/{customerId}`

**Description**: Get comprehensive financial summary for a company including all workers.

**Parameters**:
- `customerId` (path, required): Company CustomerID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/company/18279?fromDate=2024-01-01&toDate=2024-12-31
Authorization: Bearer {token}
```

**Response Example**:
```json
{
  "customerID": 18279,
  "customerName": "ABC Company",
  "customerType": 1,
  "companyId": null,
  "companyName": null,
  "totalWorkers": 15,
  "activeWorkers": 12,
  "blockedWorkers": 3,
  "totalCompanyBalance": 75000.00,
  "totalWorkerBalances": 75000.00,
  "totalInvoiceCount": 350,
  "paidInvoiceCount": 200,
  "unpaidInvoiceCount": 100,
  "partiallyPaidInvoiceCount": 50,
  "totalInvoiced": 750000.00,
  "totalPaid": 675000.00,
  "totalDue": 75000.00,
  "creditCardPayments": 400000.00,
  "checkPayments": 200000.00,
  "wirePayments": 75000.00,
  "moneyOrderPayments": 0.00,
  "firstInvoiceDate": "2023-01-10T00:00:00",
  "lastInvoiceDate": "2024-12-15T00:00:00",
  "lastPaymentDate": "2024-12-10T00:00:00",
  "due0to30Days": 30000.00,
  "due31to60Days": 25000.00,
  "due61to90Days": 15000.00,
  "dueOver90Days": 5000.00,
  "averageInvoiceAmount": 2142.86,
  "averagePaymentAmount": 2700.00,
  "daysSinceLastInvoice": 0,
  "daysSinceLastPayment": 5,
  "workers": [
    {
      "personID": 2625,
      "personName": "John Doe",
      "personEmail": "john.doe@example.com",
      "customerID": 18279,
      "customerName": "ABC Company",
      "totalInvoiced": 50000.00,
      "totalDue": 5000.00
      // ... full worker financial summary
    }
  ]
}
```

**Status Codes**:
- `200 OK`: Success
- `404 Not Found`: Company not found
- `500 Internal Server Error`: Server error

---

### 7. Get Company Invoices

**Endpoint**: `GET /api/Financial/company/{customerId}/invoices`

**Description**: Get all invoices for a company (all workers combined).

**Parameters**:
- `customerId` (path, required): Company CustomerID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/company/18279/invoices?fromDate=2024-01-01
Authorization: Bearer {token}
```

**Response**: Array of InvoiceDetailDto (same structure as Worker Invoices)

---

### 8. Get Company Payments

**Endpoint**: `GET /api/Financial/company/{customerId}/payments`

**Description**: Get all payment transactions for a company (all workers).

**Parameters**:
- `customerId` (path, required): Company CustomerID
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/company/18279/payments
Authorization: Bearer {token}
```

**Response**: Array of PaymentDetailDto (same structure as Worker Payments)

---

## Reports & Dashboard

### 9. Get Aging Report

**Endpoint**: `GET /api/Financial/aging-report`

**Description**: Get accounts receivable aging report for all customers.

**Parameters**:
- `asOfDate` (query, optional): Date to calculate aging as of (defaults to today)

**Request Example**:
```http
GET /api/Financial/aging-report?asOfDate=2024-12-15
Authorization: Bearer {token}
```

**Response Example**:
```json
[
  {
    "entityType": "Worker",
    "entityID": 2625,
    "entityName": "John Doe",
    "email": "john.doe@example.com",
    "current": 2000.00,
    "days31to60": 1500.00,
    "days61to90": 1000.00,
    "over90Days": 500.00,
    "totalDue": 5000.00,
    "invoiceCount": 10,
    "oldestInvoiceDate": "2024-01-15T00:00:00"
  }
]
```

---

### 10. Get Financial Dashboard

**Endpoint**: `GET /api/Financial/dashboard`

**Description**: Get comprehensive financial dashboard with key metrics.

**Parameters**:
- `fromDate` (query, optional): Start date filter
- `toDate` (query, optional): End date filter

**Request Example**:
```http
GET /api/Financial/dashboard?fromDate=2024-01-01&toDate=2024-12-31
Authorization: Bearer {token}
```

**Response Example**:
```json
{
  "generatedDate": "2024-12-15T10:30:00",
  "totalCompanies": 250,
  "totalWorkers": 3500,
  "totalInvoices": 45000,
  "totalRevenue": 12500000.00,
  "totalPaid": 11000000.00,
  "totalOutstanding": 1500000.00,
  "creditCardTotal": 7500000.00,
  "checkTotal": 2500000.00,
  "wireTotal": 1000000.00,
  "moneyOrderTotal": 0.00,
  "paidInvoices": 38000,
  "unpaidInvoices": 5000,
  "partiallyPaidInvoices": 2000,
  "topCustomersByRevenue": [
    {
      "customerID": 18279,
      "customerName": "ABC Company",
      "customerType": 1,
      "amount": 750000.00,
      "invoiceCount": 350
    }
  ],
  "topCustomersByOutstanding": [
    {
      "customerID": 18279,
      "customerName": "ABC Company",
      "customerType": 1,
      "amount": 75000.00,
      "invoiceCount": 50
    }
  ]
}
```

---

## Data Models

### WorkerFinancialSummaryDto

```typescript
interface WorkerFinancialSummary {
  personID: number;
  personName: string;
  personEmail?: string;
  customerID: number;
  customerName: string;
  customerType: number; // 0 = Individual, 1 = Company
  
  // Balance
  currentBalance: number;
  personBalance: number;
  
  // Invoice Statistics
  totalInvoiceCount: number;
  paidInvoiceCount: number;
  unpaidInvoiceCount: number;
  partiallyPaidInvoiceCount: number;
  
  // Financial Totals
  totalInvoiced: number;
  totalPaid: number;
  totalDue: number;
  
  // Payment Breakdown
  creditCardPayments: number;
  checkPayments: number;
  wirePayments: number;
  moneyOrderPayments: number;
  
  // Time-based Statistics
  firstInvoiceDate?: string;
  lastInvoiceDate?: string;
  lastPaymentDate?: string;
  
  // Aging Analysis
  due0to30Days: number;
  due31to60Days: number;
  due61to90Days: number;
  dueOver90Days: number;
  
  // Metrics
  averageInvoiceAmount: number;
  averagePaymentAmount: number;
  daysSinceLastInvoice: number;
  daysSinceLastPayment: number;
  
  // Status
  isBlocked: boolean;
  hasOverdueInvoices: boolean;
}
```

### CompanyFinancialSummaryDto

```typescript
interface CompanyFinancialSummary {
  customerID: number;
  customerName: string;
  customerType: number;
  companyId?: number;
  companyName?: string;
  
  // Worker Information
  totalWorkers: number;
  activeWorkers: number;
  blockedWorkers: number;
  
  // Balance
  totalCompanyBalance: number;
  totalWorkerBalances: number;
  
  // All other fields same as WorkerFinancialSummary
  // ...
  
  // Worker Details
  workers: WorkerFinancialSummary[];
}
```

### InvoiceDetailDto

```typescript
interface InvoiceDetail {
  invoice_ID: number;
  invoice_NO: string;
  personID: number;
  personName: string;
  personEmail?: string;
  customerID: number;
  customerName: string;
  inDate: string;
  outDate?: string;
  status: number;
  statusName?: string;
  
  // Financial
  total: number;
  balance: number;
  paidAmount: number;
  
  // Payments
  payments: PaymentDetail[];
  
  // Documents
  documentCount: number;
  countryCount: number;
  
  // Aging
  daysOld: number;
  isOverdue: boolean;
}
```

### PaymentDetailDto

```typescript
interface PaymentDetail {
  paymentID: number;
  paymentType: string; // "Credit Card", "Check", "Wire", "Money Order"
  amount: number;
  paymentDate: string;
  referenceNumber?: string;
  cardType?: string; // For credit cards
  bankName?: string; // For checks
}
```

### AgingReportDto

```typescript
interface AgingReport {
  entityType: string; // "Worker" or "Company"
  entityID: number;
  entityName: string;
  email?: string;
  current: number; // 0-30 days
  days31to60: number;
  days61to90: number;
  over90Days: number;
  totalDue: number;
  invoiceCount: number;
  oldestInvoiceDate?: string;
}
```

### FinancialDashboardDto

```typescript
interface FinancialDashboard {
  generatedDate: string;
  
  // Overall Metrics
  totalCompanies: number;
  totalWorkers: number;
  totalInvoices: number;
  
  // Financial Totals
  totalRevenue: number;
  totalPaid: number;
  totalOutstanding: number;
  
  // Payment Method Breakdown
  creditCardTotal: number;
  checkTotal: number;
  wireTotal: number;
  moneyOrderTotal: number;
  
  // Status Breakdown
  paidInvoices: number;
  unpaidInvoices: number;
  partiallyPaidInvoices: number;
  
  // Top Lists
  topCustomersByRevenue: TopCustomer[];
  topCustomersByOutstanding: TopCustomer[];
}

interface TopCustomer {
  customerID: number;
  customerName: string;
  customerType: number;
  amount: number;
  invoiceCount: number;
}
```

---

## Error Handling

All endpoints follow consistent error handling:

### Success Response (200 OK)
```json
{
  // Response data
}
```

### Not Found (404)
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.4",
  "title": "Not Found",
  "status": 404,
  "detail": "Worker with PersonID 2625 not found"
}
```

### Server Error (500)
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.6.1",
  "title": "Internal Server Error",
  "status": 500,
  "detail": "An error occurred while retrieving financial summary"
}
```

### Unauthorized (401)
```json
{
  "type": "https://tools.ietf.org/html/rfc7235#section-3.1",
  "title": "Unauthorized",
  "status": 401
}
```

---

## Frontend Implementation Examples

### React/TypeScript Example

```typescript
// api/financialService.ts
import axios from 'axios';

const API_BASE = 'https://localhost:7230/api/Financial';

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`
});

export const financialService = {
  // Get worker financial summary
  getWorkerSummary: async (personId: number, fromDate?: string, toDate?: string) => {
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    
    const response = await axios.get(
      `${API_BASE}/worker/id/${personId}?${params}`,
      { headers: getAuthHeader() }
    );
    return response.data;
  },

  // Get company financial summary
  getCompanySummary: async (customerId: number, fromDate?: string, toDate?: string) => {
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    
    const response = await axios.get(
      `${API_BASE}/company/${customerId}?${params}`,
      { headers: getAuthHeader() }
    );
    return response.data;
  },

  // Get worker invoices
  getWorkerInvoices: async (personId: number, fromDate?: string, toDate?: string) => {
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    
    const response = await axios.get(
      `${API_BASE}/worker/${personId}/invoices?${params}`,
      { headers: getAuthHeader() }
    );
    return response.data;
  },

  // Get financial dashboard
  getDashboard: async (fromDate?: string, toDate?: string) => {
    const params = new URLSearchParams();
    if (fromDate) params.append('fromDate', fromDate);
    if (toDate) params.append('toDate', toDate);
    
    const response = await axios.get(
      `${API_BASE}/dashboard?${params}`,
      { headers: getAuthHeader() }
    );
    return response.data;
  },

  // Get aging report
  getAgingReport: async (asOfDate?: string) => {
    const params = new URLSearchParams();
    if (asOfDate) params.append('asOfDate', asOfDate);
    
    const response = await axios.get(
      `${API_BASE}/aging-report?${params}`,
      { headers: getAuthHeader() }
    );
    return response.data;
  }
};
```

### React Component Example

```typescript
// components/WorkerFinancialSummary.tsx
import React, { useEffect, useState } from 'react';
import { financialService } from '../api/financialService';
import { WorkerFinancialSummary } from '../types/financial';

interface Props {
  personId: number;
}

export const WorkerFinancialSummaryComponent: React.FC<Props> = ({ personId }) => {
  const [summary, setSummary] = useState<WorkerFinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await financialService.getWorkerSummary(personId);
        setSummary(data);
      } catch (err) {
        setError('Failed to load financial summary');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [personId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!summary) return <div>No data available</div>;

  return (
    <div className="financial-summary">
      <h2>{summary.personName} - Financial Summary</h2>
      
      <div className="summary-cards">
        <div className="card">
          <h3>Total Invoiced</h3>
          <p className="amount">${summary.totalInvoiced.toLocaleString()}</p>
        </div>
        
        <div className="card">
          <h3>Total Paid</h3>
          <p className="amount success">${summary.totalPaid.toLocaleString()}</p>
        </div>
        
        <div className="card">
          <h3>Total Due</h3>
          <p className="amount warning">${summary.totalDue.toLocaleString()}</p>
        </div>
        
        <div className="card">
          <h3>Current Balance</h3>
          <p className="amount">${summary.currentBalance.toLocaleString()}</p>
        </div>
      </div>

      <div className="invoice-stats">
        <h3>Invoice Statistics</h3>
        <ul>
          <li>Total Invoices: {summary.totalInvoiceCount}</li>
          <li>Paid: {summary.paidInvoiceCount}</li>
          <li>Unpaid: {summary.unpaidInvoiceCount}</li>
          <li>Partially Paid: {summary.partiallyPaidInvoiceCount}</li>
        </ul>
      </div>

      <div className="aging-analysis">
        <h3>Aging Analysis</h3>
        <table>
          <thead>
            <tr>
              <th>Period</th>
              <th>Amount Due</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>0-30 Days</td>
              <td>${summary.due0to30Days.toLocaleString()}</td>
            </tr>
            <tr>
              <td>31-60 Days</td>
              <td>${summary.due31to60Days.toLocaleString()}</td>
            </tr>
            <tr>
              <td>61-90 Days</td>
              <td>${summary.due61to90Days.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Over 90 Days</td>
              <td className="overdue">${summary.dueOver90Days.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="payment-breakdown">
        <h3>Payment Methods</h3>
        <div className="payment-methods">
          <div className="method">
            <span>Credit Card:</span>
            <span>${summary.creditCardPayments.toLocaleString()}</span>
          </div>
          <div className="method">
            <span>Check:</span>
            <span>${summary.checkPayments.toLocaleString()}</span>
          </div>
          <div className="method">
            <span>Wire:</span>
            <span>${summary.wirePayments.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {summary.hasOverdueInvoices && (
        <div className="alert warning">
          <strong>Warning:</strong> This worker has overdue invoices.
        </div>
      )}

      {summary.isBlocked && (
        <div className="alert error">
          <strong>Blocked:</strong> This worker account is blocked.
        </div>
      )}
    </div>
  );
};
```

### Vue.js Example

```typescript
// composables/useFinancialData.ts
import { ref, Ref } from 'vue';
import axios from 'axios';

const API_BASE = 'https://localhost:7230/api/Financial';

export function useFinancialData() {
  const loading: Ref<boolean> = ref(false);
  const error: Ref<string | null> = ref(null);

  const getAuthHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('token')}`
  });

  const getWorkerSummary = async (
    personId: number,
    fromDate?: string,
    toDate?: string
  ) => {
    loading.value = true;
    error.value = null;

    try {
      const params = new URLSearchParams();
      if (fromDate) params.append('fromDate', fromDate);
      if (toDate) params.append('toDate', toDate);

      const response = await axios.get(
        `${API_BASE}/worker/id/${personId}?${params}`,
        { headers: getAuthHeader() }
      );

      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.detail || 'Failed to load data';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getDashboard = async (fromDate?: string, toDate?: string) => {
    loading.value = true;
    error.value = null;

    try {
      const params = new URLSearchParams();
      if (fromDate) params.append('fromDate', fromDate);
      if (toDate) params.append('toDate', toDate);

      const response = await axios.get(
        `${API_BASE}/dashboard?${params}`,
        { headers: getAuthHeader() }
      );

      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.detail || 'Failed to load dashboard';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    getWorkerSummary,
    getDashboard
  };
}
```

### Angular Example

```typescript
// services/financial.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WorkerFinancialSummary, CompanyFinancialSummary } from '../models/financial';

@Injectable({
  providedIn: 'root'
})
export class FinancialService {
  private apiBase = 'https://localhost:7230/api/Financial';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getWorkerSummary(
    personId: number,
    fromDate?: string,
    toDate?: string
  ): Observable<WorkerFinancialSummary> {
    let params = new HttpParams();
    if (fromDate) params = params.set('fromDate', fromDate);
    if (toDate) params = params.set('toDate', toDate);

    return this.http.get<WorkerFinancialSummary>(
      `${this.apiBase}/worker/id/${personId}`,
      { headers: this.getHeaders(), params }
    );
  }

  getCompanySummary(
    customerId: number,
    fromDate?: string,
    toDate?: string
  ): Observable<CompanyFinancialSummary> {
    let params = new HttpParams();
    if (fromDate) params = params.set('fromDate', fromDate);
    if (toDate) params = params.set('toDate', toDate);

    return this.http.get<CompanyFinancialSummary>(
      `${this.apiBase}/company/${customerId}`,
      { headers: this.getHeaders(), params }
    );
  }

  getDashboard(fromDate?: string, toDate?: string): Observable<any> {
    let params = new HttpParams();
    if (fromDate) params = params.set('fromDate', fromDate);
    if (toDate) params = params.set('toDate', toDate);

    return this.http.get(
      `${this.apiBase}/dashboard`,
      { headers: this.getHeaders(), params }
    );
  }
}
```

---

## Common Use Cases

### 1. Display Worker Financial Dashboard

```typescript
// Fetch and display worker financial summary with date range
const displayWorkerFinancials = async (personId: number) => {
  const today = new Date();
  const lastYear = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
  
  const summary = await financialService.getWorkerSummary(
    personId,
    lastYear.toISOString().split('T')[0],
    today.toISOString().split('T')[0]
  );
  
  // Display summary in UI
  console.log('Total Due:', summary.totalDue);
  console.log('Has Overdue:', summary.hasOverdueInvoices);
};
```

### 2. Generate Aging Report

```typescript
// Get aging report as of specific date
const generateAgingReport = async () => {
  const asOfDate = '2024-12-31';
  const report = await financialService.getAgingReport(asOfDate);
  
  // Filter customers with overdue amounts
  const overdueCustomers = report.filter(item => item.over90Days > 0);
  
  console.log('Customers with 90+ days overdue:', overdueCustomers);
};
```

### 3. Display Company Dashboard with Worker Details

```typescript
// Get company summary with all workers
const displayCompanyDashboard = async (customerId: number) => {
  const summary = await financialService.getCompanySummary(customerId);
  
  console.log('Company:', summary.customerName);
  console.log('Total Workers:', summary.totalWorkers);
  console.log('Total Due:', summary.totalDue);
  
  // Display each worker's summary
  summary.workers.forEach(worker => {
    console.log(`${worker.personName}: $${worker.totalDue}`);
  });
};
```

### 4. Filter Invoices by Date Range

```typescript
// Get invoices for Q1 2024
const getQ1Invoices = async (personId: number) => {
  const invoices = await financialService.getWorkerInvoices(
    personId,
    '2024-01-01',
    '2024-03-31'
  );
  
  // Calculate Q1 totals
  const q1Total = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const q1Due = invoices.reduce((sum, inv) => sum + inv.balance, 0);
  
  console.log('Q1 Total:', q1Total);
  console.log('Q1 Due:', q1Due);
};
```

---

## Best Practices

### 1. Date Formatting
Always use ISO 8601 date format (YYYY-MM-DD) for date parameters:
```typescript
const fromDate = '2024-01-01';
const toDate = '2024-12-31';
```

### 2. Error Handling
Always implement proper error handling:
```typescript
try {
  const summary = await financialService.getWorkerSummary(personId);
  // Handle success
} catch (error) {
  if (error.response?.status === 404) {
    // Handle not found
  } else if (error.response?.status === 401) {
    // Handle unauthorized
  } else {
    // Handle other errors
  }
}
```

### 3. Loading States
Always show loading indicators:
```typescript
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await financialService.getWorkerSummary(personId);
      // Handle data
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, [personId]);
```

### 4. Caching
Consider caching financial data:
```typescript
const cache = new Map();

const getCachedWorkerSummary = async (personId: number) => {
  const cacheKey = `worker-${personId}`;
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  
  const data = await financialService.getWorkerSummary(personId);
  cache.set(cacheKey, data);
  
  // Expire cache after 5 minutes
  setTimeout(() => cache.delete(cacheKey), 5 * 60 * 1000);
  
  return data;
};
```

### 5. Number Formatting
Always format currency properly:
```typescript
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Usage
console.log(formatCurrency(summary.totalDue)); // $5,000.00
```

---

## Performance Considerations

1. **Use Date Filters**: Always specify date ranges to limit data size
2. **Pagination**: For large invoice/payment lists, implement pagination
3. **Lazy Loading**: Load worker details on demand rather than all at once
4. **Debouncing**: Debounce search inputs when filtering by email
5. **Caching**: Cache dashboard data for short periods (1-5 minutes)

---

## Security Notes

1. **Always include JWT token** in Authorization header
2. **Never expose tokens** in logs or error messages
3. **Validate data** before sending to API
4. **Handle 401 errors** by redirecting to login
5. **Use HTTPS** in production

---

## Testing Endpoints

Use tools like Postman or cURL to test endpoints:

```bash
# Get worker summary
curl -X GET "https://localhost:7230/api/Financial/worker/id/2625?fromDate=2024-01-01" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get dashboard
curl -X GET "https://localhost:7230/api/Financial/dashboard" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get aging report
curl -X GET "https://localhost:7230/api/Financial/aging-report?asOfDate=2024-12-31" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Support & Documentation

- **API Base URL**: `https://localhost:7230/api/Financial`
- **Swagger UI**: `https://localhost:7230/swagger` (Development only)
- **All endpoints require**: JWT Bearer token authentication
- **Date format**: ISO 8601 (YYYY-MM-DD)
- **Currency**: All amounts in USD

---

## Changelog

### Version 1.0 (December 2024)
- Initial release
- All 10 financial endpoints implemented
- Complete worker and company financial summaries
- Invoice and payment tracking
- Aging reports
- Financial dashboard

---

**Last Updated**: December 15, 2024  
**API Version**: 1.0  
**Status**: Production Ready ?
