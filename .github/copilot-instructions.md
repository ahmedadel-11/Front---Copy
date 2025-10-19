<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Billing System Frontend - Angular Application

This is an Angular frontend application for a billing system that connects to a .NET Core API backend. The system manages companies, workers, worker classes, and billing limits.

## Backend API Endpoints
- `/api/auth` - Authentication endpoints
- `/api/companies` - Company management
- `/api/workers` - Worker management  
- `/api/workerclasses` - Worker class management
- `/api/limit` - Billing limit management

## Frontend Structure
- Components for each entity (Company, Worker, WorkerClass, Limit)
- Services for API communication
- Models/interfaces matching backend DTOs
- Routing and navigation
- Authentication guards and interceptors

## Development Guidelines
- Use Angular Material for UI components
- Implement reactive forms for data entry
- Use RxJS for async operations
- Follow Angular style guide conventions
- Implement error handling and loading states