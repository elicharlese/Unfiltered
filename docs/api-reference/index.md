# API Reference

This section provides documentation for the Unfiltered Consulting API. The API is built with Next.js API routes and provides endpoints for managing services, bookings, consultations, and more.

## Base URL

- **Development**: `http://localhost:3000/api`
- **Production**: `https://api.unfiltered-consulting.com`

## Authentication

Most API endpoints require authentication. The API supports the following authentication methods:

### API Key

Include your API key in the request headers:

```http
X-API-Key: your-api-key-here
```

### JWT Token

For authenticated users, include the JWT token in the Authorization header:

```http
Authorization: Bearer your-jwt-token-here
```

## Response Format

All API responses are in JSON format with the following structure:

```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

Error responses have the same structure:

```json
{
  "success": false,
  "error": "Error message",
  "code": 400
}
```

## Endpoints

### Services

#### Get All Services

**Endpoint**: `GET /services`

**Description**: Retrieve all available consulting services

**Query Parameters**:
- `category`: Filter by category (optional)
- `page`: Page number (optional, default: 1)
- `limit`: Items per page (optional, default: 10)

**Request**:
```http
GET /api/services?category=development&page=1&limit=5
X-API-Key: your-api-key-here
```

**Response**:
```json
{
  "success": true,
  "data": {
    "services": [
      {
        "id": "1",
        "name": "Web Development",
        "category": "development",
        "description": "Custom website development",
        "price": {
          "min": 1500,
          "max": 10000,
          "currency": "USD"
        },
        "features": ["Custom design", "Responsive layout", "SEO optimization"],
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "totalPages": 2,
      "totalItems": 7
    }
  },
  "message": "Services retrieved successfully"
}
```

#### Get Service by ID

**Endpoint**: `GET /services/:id`

**Description**: Retrieve a specific service by ID

**Request**:
```http
GET /api/services/1
X-API-Key: your-api-key-here
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Web Development",
    "category": "development",
    "description": "Custom website development",
    "price": {
      "min": 1500,
      "max": 10000,
      "currency": "USD"
    },
    "features": ["Custom design", "Responsive layout", "SEO optimization"],
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "message": "Service retrieved successfully"
}
```

### Bookings

#### Create Booking

**Endpoint**: `POST /bookings`

**Description**: Create a new booking

**Request Body**:
```json
{
  "serviceType": "consulting",
  "serviceId": "1",
  "date": "2024-01-15T14:00:00Z",
  "contactInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890"
  },
  "notes": "I need assistance with my business strategy"
}
```

**Request**:
```http
POST /api/bookings
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "serviceType": "consulting",
  "serviceId": "1",
  "date": "2024-01-15T14:00:00Z",
  "contactInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890"
  },
  "notes": "I need assistance with my business strategy"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "123",
    "serviceType": "consulting",
    "serviceId": "1",
    "date": "2024-01-15T14:00:00Z",
    "status": "pending",
    "contactInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "123-456-7890"
    },
    "notes": "I need assistance with my business strategy",
    "createdAt": "2024-01-10T00:00:00Z"
  },
  "message": "Booking created successfully"
}
```

#### Get Booking by ID

**Endpoint**: `GET /bookings/:id`

**Description**: Retrieve a specific booking by ID

**Request**:
```http
GET /api/bookings/123
X-API-Key: your-api-key-here
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "123",
    "serviceType": "consulting",
    "serviceId": "1",
    "date": "2024-01-15T14:00:00Z",
    "status": "confirmed",
    "contactInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "123-456-7890"
    },
    "notes": "I need assistance with my business strategy",
    "createdAt": "2024-01-10T00:00:00Z"
  },
  "message": "Booking retrieved successfully"
}
```

#### Update Booking Status

**Endpoint**: `PUT /bookings/:id/status`

**Description**: Update the status of a booking

**Request Body**:
```json
{
  "status": "confirmed"
}
```

**Request**:
```http
PUT /api/bookings/123/status
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "status": "confirmed"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "123",
    "status": "confirmed"
  },
  "message": "Booking status updated successfully"
}
```

### Consultations

#### Create Consultation

**Endpoint**: `POST /consultations`

**Description**: Create a new consultation request

**Request Body**:
```json
{
  "type": "business",
  "details": {
    "companySize": "1-10 employees",
    "industry": "Technology",
    "challenges": "Scaling operations",
    "goals": "Increase revenue by 50%",
    "timeline": "6 months",
    "budget": "5000-10000"
  },
  "contactInfo": {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "987-654-3210"
  }
}
```

**Request**:
```http
POST /api/consultations
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "type": "business",
  "details": {
    "companySize": "1-10 employees",
    "industry": "Technology",
    "challenges": "Scaling operations",
    "goals": "Increase revenue by 50%",
    "timeline": "6 months",
    "budget": "5000-10000"
  },
  "contactInfo": {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "987-654-3210"
  }
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "456",
    "type": "business",
    "status": "pending",
    "details": {
      "companySize": "1-10 employees",
      "industry": "Technology",
      "challenges": "Scaling operations",
      "goals": "Increase revenue by 50%",
      "timeline": "6 months",
      "budget": "5000-10000"
    },
    "contactInfo": {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "phone": "987-654-3210"
    },
    "createdAt": "2024-01-10T00:00:00Z"
  },
  "message": "Consultation request created successfully"
}
```

### Data Services

#### Process Data

**Endpoint**: `POST /data/process`

**Description**: Process and analyze data

**Request Body**:
```json
{
  "data": [
    {"x": 1, "y": 2},
    {"x": 2, "y": 4},
    {"x": 3, "y": 6}
  ],
  "analysisType": "regression"
}
```

**Request**:
```http
POST /api/data/process
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "data": [
    {"x": 1, "y": 2},
    {"x": 2, "y": 4},
    {"x": 3, "y": 6}
  ],
  "analysisType": "regression"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "analysisType": "regression",
    "results": {
      "equation": "y = 2x + 0",
      "rSquared": 1.0,
      "coefficients": {"slope": 2, "intercept": 0}
    },
    "processedAt": "2024-01-10T00:00:00Z"
  },
  "message": "Data processed successfully"
}
```

### GIS Services

#### Perform Spatial Analysis

**Endpoint**: `POST /gis/analyze`

**Description**: Perform spatial analysis on geospatial data

**Request Body**:
```json
{
  "data": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [-122.4194, 37.7749]
        },
        "properties": {"name": "San Francisco"}
      }
    ]
  },
  "analysisType": "cluster"
}
```

**Request**:
```http
POST /api/gis/analyze
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "data": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [-122.4194, 37.7749]
        },
        "properties": {"name": "San Francisco"}
      }
    ]
  },
  "analysisType": "cluster"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "analysisType": "cluster",
    "results": {
      "clusters": [
        {
          "id": 0,
          "center": [-122.4194, 37.7749],
          "size": 1
        }
      ]
    }
  },
  "message": "Spatial analysis completed successfully"
}
```

## Error Codes

The API uses standard HTTP status codes:

- `200`: Success
- `201`: Created
- `400`: Bad Request (invalid input)
- `401`: Unauthorized (missing or invalid authentication)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found (resource not found)
- `500`: Internal Server Error

## Rate Limiting

The API implements rate limiting to prevent abuse:

- **Anonymous users**: 50 requests per hour
- **Authenticated users**: 200 requests per hour
- **API keys**: 500 requests per hour

Headers indicating rate limits:
```http
X-RateLimit-Limit: 200
X-RateLimit-Remaining: 195
X-RateLimit-Reset: 1600000000
```

## Examples

### JavaScript (Fetch API)

```javascript
// Example: Get all services
const getServices = async () => {
  try {
    const response = await fetch('/api/services', {
      headers: {
        'X-API-Key': 'your-api-key-here'
      }
    })
    
    const data = await response.json()
    console.log(data)
  } catch (error) {
    console.error('Error:', error)
  }
}

// Example: Create a booking
const createBooking = async (bookingData) => {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': 'your-api-key-here'
      },
      body: JSON.stringify(bookingData)
    })
    
    const data = await response.json()
    console.log(data)
  } catch (error) {
    console.error('Error:', error)
  }
}
```

### Python (requests)

```python
import requests

# Example: Get all services
response = requests.get(
    'https://api.unfiltered-consulting.com/services',
    headers={'X-API-Key': 'your-api-key-here'}
)
print(response.json())

# Example: Create a booking
booking_data = {
    'serviceType': 'consulting',
    'serviceId': '1',
    'date': '2024-01-15T14:00:00Z',
    'contactInfo': {
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '123-456-7890'
    },
    'notes': 'I need assistance with my business strategy'
}

response = requests.post(
    'https://api.unfiltered-consulting.com/bookings',
    json=booking_data,
    headers={'X-API-Key': 'your-api-key-here'}
)
print(response.json())
```

## Best Practices

1. **Error Handling**: Always handle API errors properly
2. **Rate Limiting**: Respect rate limits and implement retry logic
3. **Data Validation**: Validate all input data before sending requests
4. **Security**: Keep API keys and tokens secure
5. **Caching**: Implement appropriate caching strategies
6. **Monitoring**: Monitor API usage and errors

## Support

If you encounter any issues with the API:
1. Check the API documentation
2. Verify your API key and authentication
3. Check the request format and parameters
4. Review the error messages
5. Contact support at api-support@unfiltered-consulting.com
