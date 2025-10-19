# Billing System Frontend

A modern Angular frontend application for the Billing System that connects to a .NET Core API backend.

## Features

- **Dashboard**: Overview of companies, workers, worker classes, and billing limits
- **Companies Management**: CRUD operations for company data
- **Workers Management**: Manage worker information with company and class associations
- **Worker Classes**: Define worker classifications with hourly rates
- **Billing Limits**: Set and monitor monthly billing limits for companies
- **Responsive Design**: Built with Angular Material for a modern UI/UX
- **TypeScript**: Fully typed for better development experience

## Project Structure

```
src/
├── app/
│   ├── components/          # Feature components
│   │   ├── dashboard/       # Dashboard overview
│   │   ├── companies/       # Company management
│   │   ├── workers/         # Worker management
│   │   ├── worker-classes/  # Worker class management
│   │   └── limits/          # Billing limits
│   ├── models/              # TypeScript interfaces/models
│   ├── services/            # API communication services
│   ├── app.component.ts     # Root component
│   ├── app.config.ts        # App configuration
│   └── app.routes.ts        # Routing configuration
├── environments/            # Environment configurations
└── assets/                  # Static assets
```

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18 or later)
- **npm** (comes with Node.js)
- **Angular CLI** (install globally: `npm install -g @angular/cli`)

## Installation & Setup

1. **Install Node.js**: Download and install from [nodejs.org](https://nodejs.org/)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Angular CLI globally**:
   ```bash
   npm install -g @angular/cli
   ```

4. **Update API URL**: 
   - Open `src/environments/environment.ts`
   - Update the `apiUrl` to match your backend API URL

## Development

### Running the Application

```bash
# Start the development server
ng serve

# Or use npm script
npm start
```

The application will be available at `http://localhost:4200`

### Building for Production

```bash
# Build for production
ng build --configuration production
```

### Running Tests

```bash
# Run unit tests
ng test

# Run end-to-end tests
ng e2e
```

## API Integration

The frontend connects to the following backend API endpoints:

- `GET/POST/PUT/DELETE /api/companies` - Company management
- `GET/POST/PUT/DELETE /api/workers` - Worker management
- `GET/POST/PUT/DELETE /api/workerclasses` - Worker class management
- `GET/POST/PUT/DELETE /api/limit` - Billing limit management
- `/api/auth` - Authentication endpoints

## Technologies Used

- **Angular 18** - Frontend framework
- **Angular Material** - UI component library
- **TypeScript** - Programming language
- **RxJS** - Reactive programming
- **SCSS** - Styling
- **Angular Router** - Navigation
- **Angular Forms** - Form handling

## Development Guidelines

- Use standalone components for better modularity
- Implement reactive forms for all data entry
- Use Angular Material components consistently
- Follow Angular style guide conventions
- Implement proper error handling and loading states
- Use TypeScript interfaces for type safety

## Contributing

1. Follow the existing code structure and patterns
2. Use meaningful component and service names
3. Add proper TypeScript types and interfaces
4. Test your changes thoroughly
5. Follow Angular best practices

## License

This project is part of the Billing System application.