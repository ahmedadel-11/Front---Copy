# CustomerMain Pagination Endpoints

This document describes the pagination endpoints implemented for the CustomerMain API.

## New Pagination Endpoints

All pagination endpoints follow the same pattern:
- Accept optional `pageNumber` (default: 1) and `pageSize` (default: 10) query parameters
- Return a `Response<object>` wrapper containing a `PaginatedList<T>` with metadata
- Results are ordered by `CustomerID` for consistent pagination

### Available Endpoints

#### 1. Get All Customers (Paginated)
```
GET api/CustomerMain/getAllPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of all customers (not deleted)
- Includes customer details and related data
- Ordered by CustomerID

#### 2. Get All Individuals (Paginated)
```
GET api/CustomerMain/getAllIndividualsPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of individual customers (CustomerType = 0)
- Includes customer details and related data
- Ordered by CustomerID

#### 3. Get All Companies (Paginated)
```
GET api/CustomerMain/getAllCompaniesPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of company customers (CustomerType = 1)
- Includes customer details and related data
- Ordered by CustomerID

#### 4. Get All Individual Names (Paginated)
```
GET api/CustomerMain/getAllIndividualsNamesPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of individual customer names only (minimal data)
- Returns: CustomerID, CustomerName
- Ordered by CustomerID

#### 5. Get All Company Names (Paginated)
```
GET api/CustomerMain/getAllCompaniesNamesPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of company customer names with basic info
- Returns: CustomerID, CustomerName, CustomerDBA, Notes, CompanyId
- Ordered by CustomerID

#### 6. Search Similar Companies by Name (Paginated)
```
GET api/CustomerMain/searchSimilarCompaniesByNamePaginated?companyName={companyName}&pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of companies with similar names
- Searches by first word of company name
- Returns: CustomerID, CustomerName, CustomerDBA, Notes, CompanyId
- Ordered by CustomerID

#### 7. Get Customers by Company ID (Paginated)
```
GET api/CustomerMain/getCustomersByCompanyIdPaginated/{companyId}?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of customers for a specific company
- Returns: List of CustomerDto objects

#### 8. Fetch All DBA (Paginated)
```
GET api/CustomerMain/fetchAllDbaPaginated?pageNumber={pageNumber}&pageSize={pageSize}
```
- Returns paginated list of all DBA (Doing Business As) names
- Returns: List of string values

## Response Format

All pagination endpoints return the following structure:

```json
{
  "Succeeded": true,
  "ErrorMessage": null,
  "Result": {
    "Data": [...],           // Array of items for current page
    "PageIndex": 1,          // Current page number
    "PageSize": 10,          // Items per page
    "TotalCount": 100,       // Total number of items
    "TotalPages": 10,        // Total number of pages
    "HasNextPages": true,    // Whether there are more pages
    "HasPreviousPages": false // Whether there are previous pages
  }
}
```

## Usage Examples

### Get first page of companies with 20 items per page:
```
GET api/CustomerMain/getAllCompaniesPaginated?pageNumber=1&pageSize=20
```

### Get page 3 of individual customers:
```
GET api/CustomerMain/getAllIndividualsPaginated?pageNumber=3&pageSize=10
```

### Search for companies similar to "Microsoft" with pagination:
```
GET api/CustomerMain/searchSimilarCompaniesByNamePaginated?companyName=Microsoft&pageNumber=1&pageSize=15
```

## Implementation Details

- All pagination is implemented using Entity Framework's IQueryable for efficient database queries
- Memory pagination is used for complex DTOs where database-level pagination isn't feasible
- Default page size is 10, and default page number is 1
- Error handling returns `ErrorResponse` objects with exception messages
- Performance optimized with `AsNoTracking()` for read-only operations
- **Results are ordered by CustomerID to ensure consistent pagination and meet Entity Framework requirements**

## Troubleshooting

### Common Error: "The method 'Skip' is only supported for sorted input in LINQ to Entities"

**Problem**: Entity Framework requires an `OrderBy()` clause before using `Skip()` for pagination.

**Solution**: All pagination methods now include `OrderBy(x => x.CustomerID)` to ensure proper ordering.

**Example Fix Applied**:
```csharp
// Before (causes error)
return _context.CustomerMains
    .Where(x => x.IsDelete == false)
    .AsNoTracking();

// After (works correctly)
return _context.CustomerMains
    .Where(x => x.IsDelete == false)
    .OrderBy(x => x.CustomerID)  // Required for pagination
    .AsNoTracking();
```

### If you encounter pagination issues:

1. **Check ordering**: Ensure all queryable methods include an `OrderBy()` clause
2. **Verify parameters**: pageNumber should be ? 1, pageSize should be > 0
3. **Database connectivity**: Ensure database connection is working
4. **Memory limits**: For large datasets, consider smaller page sizes

## Performance Considerations

- Use appropriate page sizes (10-50 items typically)
- Large page sizes may impact performance
- Database-level pagination is preferred over memory pagination
- Results are consistently ordered by CustomerID for reliable pagination
- Consider adding caching for frequently accessed data in future iterations