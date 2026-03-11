# Movie Management System - Backend

Enterprise-level RESTful API for a movie management system built with Node.js, Express, and MongoDB.

## Features

### Authentication & Authorization
- JWT-based authentication with access tokens
- OTP verification for login
- Role-based access control (User, Admin, Moderator, Super Admin)
- Password strength validation
- Account lockout after failed attempts
- Login history tracking

### Movie Management
- CRUD operations for movies
- Advanced search and filtering
- Genre-based categorization
- Rating and review system
- Favorites and watchlist
- Movie status management (draft, published, archived)

### Review System
- Movie reviews and ratings
- User review ownership
- Review moderation
- Helpful/Not helpful voting

### Admin Dashboard
- Comprehensive statistics
- User management
- Analytics and reporting
- Genre management

### Security
- Helmet.js for security headers
- Rate limiting
- CORS configuration
- Input validation with Joi
- SQL/NoSQL injection prevention
- Request logging with Morgan

### Performance
- MongoDB indexing for fast queries
- Pagination for large datasets
- Query optimization

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Validation**: Joi
- **Security**: Helmet, express-rate-limit
- **Logging**: Morgan

## Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controller/               # Request handlers
│   ├── admin_controller.js
│   ├── auth_controller.js
│   ├── dashboard_controller.js
│   ├── genre_controller.js
│   ├── movie_controller.js
│   └── review_controller.js
├── middlewares/              # Express middleware
│   ├── auth_middleware.js
│   ├── errorMiddleware.js
│   ├── security.js
│   └── validate.js
├── model/                    # Mongoose models
│   ├── auth_modle.js
│   ├── genre_model.js
│   ├── movie_model.js
│   ├── otp_model.js
│   ├── review_model.js
│   └── user_model.js
├── routes/                   # API routes
│   ├── admin_routes.js
│   ├── auth_routes.js
│   ├── dashboard_routes.js
│   ├── genre_routes.js
│   ├── movie_routes.js
│   └── review_routes.js
├── services/                # Business logic
│   └── otp_service.js
├── utils/                   # Utilities
│   ├── apiResponse.js
│   ├── AppError.js
│   ├── asyncHandler.js
│   ├── genreValidations.js
│   ├── validateEnv.js
│   └── validations.js
├── .env.example             # Environment variables template
├── package.json
└── server.js                 # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create environment file:
   ```bash
   cp .env.example .env
   ```

5. Configure environment variables in `.env`:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/moviedb
   SECRET_KEY=your_super_secret_key_at_least_32_characters_long
   JWT_EXPIRE=1h
   JWT_COOKIE_EXPIRE=1
   EMAIL=your_email@gmail.com
   PASS=your_app_password
   CORS_ORIGIN=http://localhost:5173
   RATE_LIMIT_WINDOW=15
   RATE_LIMIT_MAX=100
   ```

6. Start the server:
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/signin` | User login |
| POST | `/api/auth/verifyotp` | Verify OTP |
| POST | `/api/auth/forgetpassword` | Request password reset |
| POST | `/api/auth/changeforgetpass` | Reset password |
| POST | `/api/auth/changepass` | Change password (authenticated) |
| GET | `/api/auth/logout` | User logout |
| GET | `/api/auth/currentuser` | Get current user |

### Movies
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies` | Get all movies |
| GET | `/api/movies/search` | Search movies |
| GET | `/api/movies/stats` | Get movie statistics |
| GET | `/api/movies/:id` | Get movie by ID |
| POST | `/api/movies` | Create movie (admin) |
| PUT | `/api/movies/:id` | Update movie (admin) |
| DELETE | `/api/movies/:id` | Delete movie (admin) |
| POST | `/api/movies/:id/favorite` | Toggle favorite |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews/movie/:movieId` | Get movie reviews |
| POST | `/api/reviews` | Add review |
| PUT | `/api/reviews/:id` | Update review |
| DELETE | `/api/reviews/:id` | Delete review |

### Genres
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/genres` | Get all genres |
| GET | `/api/genres/:identifier` | Get genre by ID/slug |
| POST | `/api/genres` | Create genre (admin) |
| PUT | `/api/genres/:id` | Update genre (admin) |
| DELETE | `/api/genres/:id` | Delete genre (admin) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Get admin dashboard stats |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production/test) | development |
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | - |
| `SECRET_KEY` | JWT secret key | - |
| `JWT_EXPIRE` | JWT expiration time | 1h |
| `JWT_COOKIE_EXPIRE` | Cookie expiration (days) | 1 |
| `EMAIL` | SMTP email for OTP | - |
| `PASS` | SMTP password/app password | - |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:5173 |
| `RATE_LIMIT_WINDOW` | Rate limit window (minutes) | 15 |
| `RATE_LIMIT_MAX` | Max requests per window | 100 |

## Validation Rules

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Movie Fields
- Title: Required, max 200 characters
- Genre: At least one required
- Release Year: 1888 to current year + 5
- Duration: 1-600 minutes

## Error Handling

The application uses a centralized error handling middleware that:
- Catches all operational errors
- Returns consistent JSON error responses
- Logs errors in development mode
- Handles Mongoose validation and cast errors

## Security Features

1. **Helmet.js**: Sets security HTTP headers
2. **Rate Limiting**: Prevents API abuse
3. **Input Validation**: Validates all inputs with Joi
4. **CORS**: Configured for specific origins
5. **JWT**: Secure token-based authentication
6. **Password Hashing**: Bcrypt with salt rounds

## Logging

- **Morgan**: HTTP request logging
- Development: Colored console output
- Production: Combined log format

## API Response Format

### Success Response
```json
{
  "status": true,
  "message": "Success message",
  "data": { ... },
  "meta": { ... }
}
```

### Error Response
```json
{
  "status": false,
  "message": "Error message",
  "errors": { ... }
}
```

## License

ISC

