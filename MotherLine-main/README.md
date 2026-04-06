# Digital Health Platform API

A secure REST API for a digital health platform where patients can register, log in, and upload their medical reports.

## Features

- User registration and authentication with JWT
- Secure file upload for medical reports (PDF and JPG/JPEG)
- File metadata storage in MongoDB
- Rate limiting and security headers
- Preview URL generation for uploaded files

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd digital-health-platform
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```
MONGODB_URI=mongodb://localhost:27017/health_platform
JWT_SECRET=your_jwt_secret_key_here
PORT=3000
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,application/pdf
```

4. Create the uploads directory:
```bash
mkdir uploads
```

5. Start the server:
```bash
npm start
```

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
    "email": "user@example.com",
    "password": "password123",
    "fullName": "John Doe",
    "role": "patient"
}
```

#### Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

### Medical Reports

#### Upload Report
- **POST** `/api/reports/upload`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** `multipart/form-data`
  - `report`: File (PDF or JPG/JPEG, max 5MB)
  - `description`: String (optional)

#### Get User's Reports
- **GET** `/api/reports/my-reports`
- **Headers:** `Authorization: Bearer <token>`

#### View/Download Report
- **GET** `/api/reports/view/:filename`
- **Headers:** `Authorization: Bearer <token>`

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- Helmet security headers
- File type validation
- Maximum file size limit
- CORS enabled

## Error Handling

The API includes comprehensive error handling for:
- Invalid credentials
- File upload errors
- Server errors
- Authentication errors
- File type validation
- File size validation

## Testing

You can use the provided Postman collection to test all API endpoints. Import the collection from:
`postman/Digital_Health_Platform.postman_collection.json`

## License

MIT 