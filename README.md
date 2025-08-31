# 💊 Prescription Management System

A full-stack web application for managing prescription refills with a Node.js/Express backend and Next.js frontend.

## 🚀 Features

- **REST API Backend**: Complete CRUD operations for prescription management
- **Modern Frontend**: React-based UI with real-time updates
- **Search & Filter**: Find prescriptions by patient name or medication
- **Refill Management**: Track remaining refills and update fill dates
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Comprehensive error messages and validation
- **Testing Suite**: Unit tests with Jest and Supertest
- **Docker Support**: Containerized deployment ready
- **CI/CD Pipeline**: GitHub Actions for automated testing

## 🏗️ Architecture

### Backend (Node.js/Express)
- **GET /prescriptions** - Retrieve all prescriptions
- **POST /prescriptions** - Add new prescription
- **PUT /prescriptions/:id/refill** - Process prescription refill
- **GET /health** - Health check endpoint

### Frontend (Next.js/React)
- Prescription list with search functionality
- Add prescription modal form
- Refill button with real-time updates
- Error handling and loading states

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Docker (optional, for containerized deployment)

## 🛠️ Installation & Setup

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd prescription-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start both backend and frontend**
   ```bash
   npm run dev
   ```
   This runs both servers concurrently:
   - Backend: http://localhost:3001
   - Frontend: http://localhost:3000

### Alternative: Run Separately

**Backend only:**
```bash
npm run dev:backend
```

**Frontend only:**
```bash
npm run dev:frontend
```

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop services
docker-compose down
```

### Manual Docker Build
```bash
# Build backend
docker build --target backend -t prescription-backend .

# Build frontend
docker build --target frontend -t prescription-frontend .

# Run backend
docker run -p 3001:3001 prescription-backend

# Run frontend
docker run -p 3000:3000 prescription-frontend
```

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Watch Mode
```bash
npm run test:watch
```

### Test Coverage Report
After running tests with coverage, open `coverage/lcov-report/index.html` in your browser.

## 📡 API Documentation

### Prescription Object
```json
{
  "id": "uuid-string",
  "patientName": "John Doe",
  "medication": "Lisinopril 10mg",
  "refillsRemaining": 3,
  "lastFilledDate": "2024-01-15T00:00:00.000Z"
}
```

### Endpoints

#### GET /prescriptions
Returns list of all prescriptions.

**Response:**
```json
{
  "success": true,
  "data": [/* array of prescriptions */],
  "count": 3
}
```

#### POST /prescriptions
Creates a new prescription.

**Request Body:**
```json
{
  "patientName": "Jane Smith",
  "medication": "Metformin 500mg",
  "refillsRemaining": 5,
  "lastFilledDate": "2024-01-01T00:00:00.000Z" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Prescription created successfully",
  "data": {/* prescription object */}
}
```

#### PUT /prescriptions/:id/refill
Processes a prescription refill.

**Response (Success):**
```json
{
  "success": true,
  "message": "Prescription refilled successfully",
  "data": {/* updated prescription object */}
}
```

**Response (No Refills):**
```json
{
  "success": false,
  "message": "No refills remaining for this prescription"
}
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for custom configuration:

```env
# Backend
PORT=3001
NODE_ENV=development

# Frontend (Next.js)
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Database
Currently uses in-memory storage. For production, consider integrating:
- PostgreSQL
- MongoDB
- MySQL

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production servers
npm run start:backend &
npm start
```

### CI/CD Pipeline
The project includes GitHub Actions workflow (`.github/workflows/ci.yml`) that:
- Runs tests on multiple Node.js versions
- Performs linting and coverage checks
- Builds Docker images
- Tests containerized deployment

## 🎯 Design Decisions

### Backend Architecture
- **Express.js**: Lightweight and flexible web framework
- **In-memory Storage**: Simple for demo; easily replaceable with database
- **UUID**: Unique identifiers for prescriptions
- **Comprehensive Validation**: Input sanitization and error handling

### Frontend Architecture
- **Next.js**: React framework with SSR capabilities
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **TypeScript**: Type safety and better developer experience
- **Component-based**: Modular and reusable UI components

### Testing Strategy
- **Unit Tests**: Backend API endpoint testing
- **Integration Tests**: Complete workflow testing
- **Error Scenarios**: Edge cases and error handling
- **Coverage Reports**: Ensure comprehensive test coverage

## 🔍 Assumptions

1. **Single User**: No authentication/authorization implemented
2. **In-Memory Data**: Data resets on server restart
3. **Simple Validation**: Basic input validation without complex business rules
4. **Local Development**: Designed for local development and demo purposes

## 🛣️ Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication and authorization
- [ ] Prescription history tracking
- [ ] Email notifications for low refills
- [ ] Barcode scanning for medications
- [ ] Prescription expiration tracking
- [ ] Multi-tenant support
- [ ] Advanced reporting and analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or issues, please open a GitHub issue or contact the development team.
