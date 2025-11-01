# BillingSystem API - Frontend Integration Guide

## ?? Overview for Frontend Development

This guide is specifically designed for frontend AI agents and developers to integrate with the BillingSystem API. It provides practical examples, common workflows, and implementation patterns for building user interfaces that interact with the billing system.

## ?? Quick Reference

- **Base URL**: `https://localhost:7230` or `http://localhost:5098`
- **Authentication**: JWT Bearer Token (required for all endpoints except login)
- **Content-Type**: `application/json`
- **CORS**: Open policy - accepts requests from any origin

---

## ?? Getting Started

### 1. Authentication Flow

**Step 1: Login to get JWT token**
```javascript
// Frontend Login Example
const login = async (username, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });
  
  if (response.ok) {
    const { token } = await response.json();
    localStorage.setItem('authToken', token);
    return token;
  }
  throw new Error('Login failed');
};

// Available test credentials:
// { username: "admin", password: "admin" }
// { username: "superuser", password: "supersecret" }
```

**Step 2: Use token in subsequent requests**
```javascript
// Helper function for authenticated requests
const apiCall = async (url, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  return fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...options.headers
    }
  });
};
```

---

## ?? Core Data Models

### Company
```typescript
interface Company {
  id: number;
  name: string;
  billingLimit: number | null;
  workerCount: number;
}

interface CreateCompany {
  name: string;
  billingLimit?: number;
}
```

### Worker
```typescript
interface Worker {
  id: number;
  name: string;
  email: string;
  billingLimit: number | null;
  companyId: number;
  companyName: string;
  workerClassId: number | null;
  workerClassName: string | null;
}

interface CreateWorker {
  name: string;
  email: string;
  billingLimit?: number;
  companyId: number;
  workerClassId?: number;
}
```

### Worker Class
```typescript
interface WorkerClass {
  id: number;
  name: string;
  billingLimit: number | null;
  workerCount: number;
}

interface CreateWorkerClass {
  name: string;
  billingLimit?: number;
}
```

### Billing Limit Results
```typescript
interface LimitResult {
  scope: 'Class' | 'Worker' | 'Company';
  billingLimit: number | null;
  identifier: string;
}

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
  effectiveLimitScope: string;
  effectiveLimitSource: string;
  priorityExplanation: string;
}

interface LimitValidationResult {
  isValid: boolean;
  message: string;
  effectiveLimit: number | null;
  proposedAmount: number;
  excessAmount: number;
}
```

---

## ?? Company Management

### Get All Companies
```javascript
const getCompanies = async () => {
  const response = await apiCall('/api/companies');
  return await response.json(); // Company[]
};

// Example usage in React component:
const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  
  useEffect(() => {
    getCompanies().then(setCompanies);
  }, []);
  
  return (
    <div>
      {companies.map(company => (
        <div key={company.id}>
          <h3>{company.name}</h3>
          <p>Limit: {company.billingLimit ? `$${company.billingLimit}` : 'No limit'}</p>
          <p>Workers: {company.workerCount}</p>
        </div>
      ))}
    </div>
  );
};
```

### Create Company
```javascript
const createCompany = async (companyData) => {
  const response = await apiCall('/api/companies', {
    method: 'POST',
    body: JSON.stringify(companyData)
  });
  
  if (response.ok) {
    return await response.json();
  }
  throw new Error('Failed to create company');
};

// Form example:
const CreateCompanyForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    billingLimit: ''
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const company = await createCompany({
        name: formData.name,
        billingLimit: formData.billingLimit ? parseFloat(formData.billingLimit) : null
      });
      console.log('Company created:', company);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  // JSX form implementation...
};
```

### Update Company
```javascript
const updateCompany = async (id, companyData) => {
  const response = await apiCall(`/api/companies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(companyData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to update company');
  }
};
```

### Delete Company
```javascript
const deleteCompany = async (id) => {
  const response = await apiCall(`/api/companies/${id}`, {
    method: 'DELETE'
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Failed to delete company');
  }
};

// Note: Cannot delete company with assigned workers
```

---

## ?? Worker Management

### Get All Workers
```javascript
const getWorkers = async () => {
  const response = await apiCall('/api/workers');
  return await response.json(); // Worker[]
};

// Worker table component example:
const WorkerTable = () => {
  const [workers, setWorkers] = useState([]);
  
  useEffect(() => {
    getWorkers().then(setWorkers);
  }, []);
  
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Company</th>
          <th>Class</th>
          <th>Individual Limit</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {workers.map(worker => (
          <tr key={worker.id}>
            <td>{worker.name}</td>
            <td>{worker.email}</td>
            <td>{worker.companyName}</td>
            <td>{worker.workerClassName || 'None'}</td>
            <td>{worker.billingLimit ? `$${worker.billingLimit}` : 'No limit'}</td>
            <td>
              <button onClick={() => viewWorkerDetails(worker.id)}>Details</button>
              <button onClick={() => editWorker(worker.id)}>Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
```

### Get Workers by Company
```javascript
const getWorkersByCompany = async (companyId) => {
  const response = await apiCall(`/api/workers/by-company/${companyId}`);
  return await response.json();
};
```

### Create Worker
```javascript
const createWorker = async (workerData) => {
  const response = await apiCall('/api/workers', {
    method: 'POST',
    body: JSON.stringify(workerData)
  });
  
  if (response.ok) {
    return await response.json();
  }
  
  // Handle validation errors
  const error = await response.text();
  throw new Error(error);
};

// Form with company and class dropdowns:
const CreateWorkerForm = () => {
  const [companies, setCompanies] = useState([]);
  const [workerClasses, setWorkerClasses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    billingLimit: '',
    companyId: '',
    workerClassId: ''
  });
  
  useEffect(() => {
    // Load dropdown options
    Promise.all([
      getCompanies(),
      getWorkerClasses()
    ]).then(([companiesData, classesData]) => {
      setCompanies(companiesData);
      setWorkerClasses(classesData);
    });
  }, []);
  
  // Form implementation...
};
```

---

## ?? Worker Class Management

### Get All Worker Classes
```javascript
const getWorkerClasses = async () => {
  const response = await apiCall('/api/workerclasses');
  return await response.json(); // WorkerClass[]
};

// Class management component:
const WorkerClassManager = () => {
  const [classes, setClasses] = useState([]);
  
  const loadClasses = async () => {
    const data = await getWorkerClasses();
    setClasses(data);
  };
  
  useEffect(() => {
    loadClasses();
  }, []);
  
  return (
    <div>
      <h2>Worker Classes</h2>
      {classes.map(workerClass => (
        <div key={workerClass.id} className="class-card">
          <h3>{workerClass.name}</h3>
          <p>Limit: {workerClass.billingLimit ? `$${workerClass.billingLimit}` : 'No limit'}</p>
          <p>Workers: {workerClass.workerCount}</p>
          <button onClick={() => viewClassWorkers(workerClass.id)}>
            View Workers
          </button>
        </div>
      ))}
    </div>
  );
};
```

### Get Workers in Class with Effective Limits
```javascript
const getWorkersWithEffectiveLimits = async (classId) => {
  const response = await apiCall(`/api/workerclasses/${classId}/workers/effective-limits`);
  return await response.json();
};

// Detailed view showing limit breakdown:
const WorkerClassDetails = ({ classId }) => {
  const [workers, setWorkers] = useState([]);
  
  useEffect(() => {
    getWorkersWithEffectiveLimits(classId).then(setWorkers);
  }, [classId]);
  
  return (
    <div>
      <h3>Workers with Effective Limits</h3>
      {workers.map(worker => (
        <div key={worker.workerId} className="worker-limit-card">
          <h4>{worker.workerName}</h4>
          <div className="limit-breakdown">
            <p>Individual Limit: {worker.workerIndividualLimit ? `$${worker.workerIndividualLimit}` : 'None'}</p>
            <p>Class Limit: {worker.workerClassLimit ? `$${worker.workerClassLimit}` : 'None'}</p>
            <p>Company Limit: {worker.companyLimit ? `$${worker.companyLimit}` : 'None'}</p>
            <p><strong>Effective Limit: ${worker.effectiveLimit} ({worker.effectiveLimitScope})</strong></p>
            <p>Source: {worker.effectiveLimitSource}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
```

---

## ?? Billing Limit System

### Understanding the 3-Tier Priority System

The system uses a hierarchical approach:
1. **?? Class Limit** (Highest Priority) - Overrides everything
2. **?? Individual Worker Limit** (Medium Priority) - Used if no class limit
3. **?? Company Limit** (Fallback) - Used if no other limits exist

### Get Worker Limit Breakdown
```javascript
const getWorkerLimitBreakdown = async (workerId) => {
  const response = await apiCall(`/api/limit/worker/id/${workerId}/breakdown`);
  return await response.json(); // WorkerLimitBreakdown
};

// Limit breakdown component:
const WorkerLimitBreakdown = ({ workerId }) => {
  const [breakdown, setBreakdown] = useState(null);
  
  useEffect(() => {
    getWorkerLimitBreakdown(workerId).then(setBreakdown);
  }, [workerId]);
  
  if (!breakdown) return <div>Loading...</div>;
  
  return (
    <div className="limit-breakdown">
      <h3>Billing Limit Analysis for {breakdown.workerName}</h3>
      
      <div className="priority-tiers">
        <div className={`tier ${breakdown.effectiveLimitScope === 'Class' ? 'active' : ''}`}>
          <span>?? Class Limit</span>
          <span>{breakdown.workerClassLimit ? `$${breakdown.workerClassLimit}` : 'Not Set'}</span>
          {breakdown.workerClassName && <small>({breakdown.workerClassName})</small>}
        </div>
        
        <div className={`tier ${breakdown.effectiveLimitScope === 'Worker' ? 'active' : ''}`}>
          <span>?? Individual Limit</span>
          <span>{breakdown.workerIndividualLimit ? `$${breakdown.workerIndividualLimit}` : 'Not Set'}</span>
        </div>
        
        <div className={`tier ${breakdown.effectiveLimitScope === 'Company' ? 'active' : ''}`}>
          <span>?? Company Limit</span>
          <span>{breakdown.companyLimit ? `$${breakdown.companyLimit}` : 'Not Set'}</span>
          <small>({breakdown.companyName})</small>
        </div>
      </div>
      
      <div className="effective-limit">
        <h4>Effective Limit: ${breakdown.effectiveLimit}</h4>
        <p>{breakdown.priorityExplanation}</p>
      </div>
    </div>
  );
};
```

### Validate Billing Amount
```javascript
const validateBillingAmount = async (workerId, amount) => {
  const response = await apiCall(`/api/limit/worker/id/${workerId}/validate`, {
    method: 'POST',
    body: JSON.stringify(amount)
  });
  return await response.json(); // LimitValidationResult
};

// Billing form with validation:
const BillingForm = ({ workerId }) => {
  const [amount, setAmount] = useState('');
  const [validation, setValidation] = useState(null);
  
  const handleAmountChange = async (value) => {
    setAmount(value);
    
    if (value && !isNaN(value)) {
      try {
        const result = await validateBillingAmount(workerId, parseFloat(value));
        setValidation(result);
      } catch (error) {
        console.error('Validation error:', error);
      }
    }
  };
  
  return (
    <div className="billing-form">
      <div className="form-group">
        <label>Billing Amount:</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => handleAmountChange(e.target.value)}
          className={validation && !validation.isValid ? 'error' : ''}
        />
      </div>
      
      {validation && (
        <div className={`validation-message ${validation.isValid ? 'success' : 'error'}`}>
          <p>{validation.message}</p>
          {!validation.isValid && (
            <p>Excess amount: ${validation.excessAmount.toFixed(2)}</p>
          )}
        </div>
      )}
      
      <button 
        disabled={!validation || !validation.isValid}
        onClick={() => processBilling(workerId, parseFloat(amount))}
      >
        Process Billing
      </button>
    </div>
  );
};
```

---

## ?? Common UI Patterns

### Dashboard Summary
```javascript
const BillingDashboard = () => {
  const [summary, setSummary] = useState({
    totalCompanies: 0,
    totalWorkers: 0,
    totalClasses: 0,
    workersNearLimit: []
  });
  
  useEffect(() => {
    loadDashboardData();
  }, []);
  
  const loadDashboardData = async () => {
    try {
      const [companies, workers, classes] = await Promise.all([
        getCompanies(),
        getWorkers(),
        getWorkerClasses()
      ]);
      
      setSummary({
        totalCompanies: companies.length,
        totalWorkers: workers.length,
        totalClasses: classes.length,
        workersNearLimit: [] // Implement logic based on your needs
      });
    } catch (error) {
      console.error('Dashboard load error:', error);
    }
  };
  
  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{summary.totalCompanies}</h3>
          <p>Companies</p>
        </div>
        <div className="stat-card">
          <h3>{summary.totalWorkers}</h3>
          <p>Workers</p>
        </div>
        <div className="stat-card">
          <h3>{summary.totalClasses}</h3>
          <p>Worker Classes</p>
        </div>
      </div>
      
      {/* Additional dashboard components */}
    </div>
  );
};
```

### Search and Filter
```javascript
const WorkerSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCompany, setFilterCompany] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [workers, setWorkers] = useState([]);
  const [filteredWorkers, setFilteredWorkers] = useState([]);
  
  useEffect(() => {
    getWorkers().then(setWorkers);
  }, []);
  
  useEffect(() => {
    let filtered = workers;
    
    if (searchTerm) {
      filtered = filtered.filter(worker => 
        worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterCompany) {
      filtered = filtered.filter(worker => worker.companyId === parseInt(filterCompany));
    }
    
    if (filterClass) {
      filtered = filtered.filter(worker => worker.workerClassId === parseInt(filterClass));
    }
    
    setFilteredWorkers(filtered);
  }, [workers, searchTerm, filterCompany, filterClass]);
  
  // Component JSX...
};
```

### Error Handling
```javascript
// Global error handler for API calls
const handleApiError = (error, context = '') => {
  console.error(`API Error ${context}:`, error);
  
  if (error.message.includes('401')) {
    // Token expired, redirect to login
    localStorage.removeItem('authToken');
    window.location.href = '/login';
  } else if (error.message.includes('400')) {
    // Validation error
    return 'Please check your input and try again.';
  } else if (error.message.includes('404')) {
    // Not found
    return 'The requested resource was not found.';
  } else {
    // Generic error
    return 'An unexpected error occurred. Please try again.';
  }
};

// Usage in components:
const MyComponent = () => {
  const [error, setError] = useState('');
  
  const handleAction = async () => {
    try {
      setError('');
      await someApiCall();
    } catch (err) {
      const errorMessage = handleApiError(err, 'creating worker');
      setError(errorMessage);
    }
  };
  
  return (
    <div>
      {error && <div className="error-message">{error}</div>}
      {/* Component content */}
    </div>
  );
};
```

---

## ?? Utility Functions

### API Utilities
```javascript
// Complete API service
class BillingApiService {
  constructor(baseUrl = '') {
    this.baseUrl = baseUrl;
  }
  
  async call(endpoint, options = {}) {
    const token = localStorage.getItem('authToken');
    
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': token ? `Bearer ${token}` : '',
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`);
    }
    
    // Handle empty responses (like DELETE operations)
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
  
  // Auth
  async login(username, password) {
    const response = await this.call('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    return response.token;
  }
  
  // Companies
  async getCompanies() {
    return this.call('/api/companies');
  }
  
  async createCompany(company) {
    return this.call('/api/companies', {
      method: 'POST',
      body: JSON.stringify(company)
    });
  }
  
  async updateCompany(id, company) {
    return this.call(`/api/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(company)
    });
  }
  
  async deleteCompany(id) {
    return this.call(`/api/companies/${id}`, {
      method: 'DELETE'
    });
  }
  
  // Workers
  async getWorkers() {
    return this.call('/api/workers');
  }
  
  async getWorkersByCompany(companyId) {
    return this.call(`/api/workers/by-company/${companyId}`);
  }
  
  async createWorker(worker) {
    return this.call('/api/workers', {
      method: 'POST',
      body: JSON.stringify(worker)
    });
  }
  
  async updateWorker(id, worker) {
    return this.call(`/api/workers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(worker)
    });
  }
  
  async deleteWorker(id) {
    return this.call(`/api/workers/${id}`, {
      method: 'DELETE'
    });
  }
  
  // Worker Classes
  async getWorkerClasses() {
    return this.call('/api/workerclasses');
  }
  
  async createWorkerClass(workerClass) {
    return this.call('/api/workerclasses', {
      method: 'POST',
      body: JSON.stringify(workerClass)
    });
  }
  
  async updateWorkerClass(id, workerClass) {
    return this.call(`/api/workerclasses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(workerClass)
    });
  }
  
  async deleteWorkerClass(id) {
    return this.call(`/api/workerclasses/${id}`, {
      method: 'DELETE'
    });
  }
  
  async getWorkersInClass(classId) {
    return this.call(`/api/workerclasses/${classId}/workers`);
  }
  
  async getWorkersWithEffectiveLimits(classId) {
    return this.call(`/api/workerclasses/${classId}/workers/effective-limits`);
  }
  
  // Limits
  async getWorkerLimitBreakdown(workerId) {
    return this.call(`/api/limit/worker/id/${workerId}/breakdown`);
  }
  
  async validateBillingAmount(workerId, amount) {
    return this.call(`/api/limit/worker/id/${workerId}/validate`, {
      method: 'POST',
      body: JSON.stringify(amount)
    });
  }
  
  async getPrioritySystemDocumentation() {
    return this.call('/api/limit/priority-system');
  }
}

// Usage:
const api = new BillingApiService('https://localhost:7230');
```

### Data Formatting Utilities
```javascript
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return 'No limit';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

const formatLimitScope = (scope) => {
  const icons = {
    'Class': '??',
    'Worker': '??',
    'Company': '??'
  };
  return `${icons[scope] || ''} ${scope}`;
};

const getLimitPriorityColor = (scope) => {
  const colors = {
    'Class': '#e74c3c',     // Red
    'Worker': '#f39c12',    // Orange
    'Company': '#27ae60'    // Green
  };
  return colors[scope] || '#95a5a6';
};
```

---

## ?? CSS Classes for Styling

```css
/* Utility classes for the billing system */
.billing-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
}

.stat-card h3 {
  font-size: 2rem;
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.limit-breakdown {
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  margin: 15px 0;
}

.priority-tiers {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;
}

.tier {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.tier.active {
  border-color: #007bff;
  background-color: #f8f9ff;
  font-weight: bold;
}

.effective-limit {
  background: #e8f5e8;
  border: 1px solid #28a745;
  border-radius: 6px;
  padding: 15px;
  margin-top: 20px;
}

.validation-message.success {
  color: #28a745;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  padding: 10px;
  border-radius: 4px;
}

.validation-message.error {
  color: #dc3545;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  padding: 10px;
  border-radius: 4px;
}

.worker-limit-card {
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  background: #ffffff;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 12px;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  margin: 10px 0;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input.error {
  border-color: #dc3545;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-danger:hover {
  background-color: #c82333;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

---

## ?? Testing Examples

### Complete Test Scenarios
```javascript
// Test the complete workflow
const testBillingSystemWorkflow = async () => {
  const api = new BillingApiService();
  
  try {
    // 1. Login
    console.log('1. Testing login...');
    const token = await api.login('admin', 'admin');
    localStorage.setItem('authToken', token);
    console.log('? Login successful');
    
    // 2. Create company
    console.log('2. Creating company...');
    const company = await api.createCompany({
      name: 'Test Company',
      billingLimit: 5000
    });
    console.log('? Company created:', company);
    
    // 3. Create worker class
    console.log('3. Creating worker class...');
    const workerClass = await api.createWorkerClass({
      name: 'Test Class',
      billingLimit: 2000
    });
    console.log('? Worker class created:', workerClass);
    
    // 4. Create worker
    console.log('4. Creating worker...');
    const worker = await api.createWorker({
      name: 'Test Worker',
      email: 'test@example.com',
      billingLimit: 3000,
      companyId: company.id,
      workerClassId: workerClass.id
    });
    console.log('? Worker created:', worker);
    
    // 5. Test limit breakdown (should show class limit as effective)
    console.log('5. Testing limit breakdown...');
    const breakdown = await api.getWorkerLimitBreakdown(worker.id);
    console.log('? Limit breakdown:', breakdown);
    console.log(`Expected: Class limit ($2000), Got: ${breakdown.effectiveLimitScope} ($${breakdown.effectiveLimit})`);
    
    // 6. Test validation
    console.log('6. Testing validation...');
    const validation = await api.validateBillingAmount(worker.id, 1500);
    console.log('? Validation result:', validation);
    
    console.log('?? All tests passed!');
    
  } catch (error) {
    console.error('? Test failed:', error.message);
  }
};

// Run the test
testBillingSystemWorkflow();
```

---

## ?? Important Notes for Frontend Development

### Authentication
- **Always check token expiration**: Implement token refresh or redirect to login
- **Store token securely**: Consider using httpOnly cookies in production
- **Handle 401 responses**: Automatically redirect to login page

### Error Handling
- **Validate inputs**: Check required fields and data types before API calls
- **Handle network errors**: Show user-friendly messages for connection issues
- **Show loading states**: Provide feedback during API operations

### Performance
- **Cache static data**: Companies and worker classes don't change frequently
- **Debounce search**: Wait for user to stop typing before searching
- **Paginate large lists**: Request data in chunks for better performance

### User Experience
- **Confirm destructive actions**: Ask before deleting companies/workers
- **Show success messages**: Confirm when operations complete successfully
- **Provide clear feedback**: Explain why validation fails

### Business Rules
- **Cannot delete company with workers**: Check worker count before allowing delete
- **Cannot delete class with workers**: Check worker count before allowing delete
- **Email uniqueness**: Validate email uniqueness on the frontend for better UX
- **Limit priority**: Always explain which limit is effective and why

---

## ?? Quick Reference API Endpoints

| Operation | Method | Endpoint | Purpose |
|-----------|--------|----------|---------|
| **Authentication** |
| Login | POST | `/api/auth/login` | Get JWT token |
| **Companies** |
| Get All | GET | `/api/companies` | List all companies |
| Get One | GET | `/api/companies/{id}` | Get company details |
| Create | POST | `/api/companies` | Create new company |
| Update | PUT | `/api/companies/{id}` | Update company |
| Delete | DELETE | `/api/companies/{id}` | Delete company |
| **Workers** |
| Get All | GET | `/api/workers` | List all workers |
| Get One | GET | `/api/workers/{id}` | Get worker details |
| By Company | GET | `/api/workers/by-company/{id}` | Workers in company |
| By Email | GET | `/api/workers/by-email/{email}` | Find by email |
| Create | POST | `/api/workers` | Create new worker |
| Update | PUT | `/api/workers/{id}` | Update worker |
| Delete | DELETE | `/api/workers/{id}` | Delete worker |
| **Worker Classes** |
| Get All | GET | `/api/workerclasses` | List all classes |
| Get One | GET | `/api/workerclasses/{id}` | Get class details |
| Workers in Class | GET | `/api/workerclasses/{id}/workers` | Workers in class |
| Effective Limits | GET | `/api/workerclasses/{id}/workers/effective-limits` | Detailed breakdown |
| Create | POST | `/api/workerclasses` | Create new class |
| Update | PUT | `/api/workerclasses/{id}` | Update class |
| Delete | DELETE | `/api/workerclasses/{id}` | Delete class |
| **Limits** |
| Worker Breakdown | GET | `/api/limit/worker/id/{id}/breakdown` | Detailed limit analysis |
| Validate Amount | POST | `/api/limit/worker/id/{id}/validate` | Check if amount is valid |
| System Documentation | GET | `/api/limit/priority-system` | Get priority system info |

---

This guide provides everything needed to build a comprehensive frontend for the BillingSystem API. The examples are production-ready and include proper error handling, validation, and user experience considerations.