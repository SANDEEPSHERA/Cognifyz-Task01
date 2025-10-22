# HTML Forms with Server-Side Rendering

This project demonstrates server-side rendering with Express.js and EJS templates, featuring interactive HTML forms for user input and submission handling.

## Features

- **Three Interactive Forms:**
  - Personal Information Form
  - Contact Us Form  
  - User Registration Form

- **Server-Side Rendering:** Uses EJS templates for dynamic HTML generation
- **Form Validation:** Client-side and server-side validation
- **Responsive Design:** Modern, mobile-friendly UI
- **API Endpoints:** RESTful API to view form submissions
- **Error Handling:** Comprehensive error handling and user feedback

## Prerequisites

- Node.js (version 14.0.0 or higher)
- npm (Node Package Manager)

## Installation

1. **Clone or download the project files**

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## Usage

### 1. Access the Application
Open your browser and navigate to `http://localhost:3000`

### 2. Fill Out Forms
You'll see three forms:

#### Personal Information Form
- First Name, Last Name (required)
- Email Address (required)
- Phone Number (optional)
- Age (optional)

#### Contact Us Form
- Your Name (required)
- Your Email (required)
- Subject dropdown (required)
- Message textarea (required)

#### User Registration Form
- Username (required, must be unique)
- Email (required, must be unique)
- Password (required, minimum 6 characters)
- Confirm Password (required, must match)
- Country dropdown (required)

### 3. View Form Submissions

#### Via Web Interface
- Submit any form to see success/error messages
- Messages are displayed dynamically using server-side rendering

#### Via API Endpoints
- **View all submissions:**
  ```
  GET http://localhost:3000/api/submissions
  ```

- **View specific form type:**
  ```
  GET http://localhost:3000/api/submissions/personal
  GET http://localhost:3000/api/submissions/contact
  GET http://localhost:3000/api/submissions/registration
  ```

## Project Structure

```
├── server.js          # Main Express server
├── package.json       # Node.js dependencies and scripts
├── views/
│   └── index.ejs     # EJS template with HTML forms
└── README.md         # This file
```

## Technical Implementation

### Server-Side Rendering (SSR)
- **EJS Templates:** Dynamic HTML generation with embedded JavaScript
- **Express.js:** Web framework for handling HTTP requests
- **Body Parser:** Middleware for parsing form data

### Form Handling
- **POST Endpoints:** `/submit-personal`, `/submit-contact`, `/submit-registration`
- **Data Validation:** Server-side validation with error messages
- **In-Memory Storage:** Form submissions stored in memory (for demo purposes)

### Frontend Features
- **Responsive Design:** CSS Grid and Flexbox for mobile-friendly layout
- **Form Validation:** HTML5 validation attributes
- **User Feedback:** Success and error messages via EJS
- **Modern UI:** Gradient backgrounds, hover effects, and smooth transitions

## API Documentation

### Form Submission Endpoints

#### POST /submit-personal
Submit personal information form.

**Request Body:**
```json
{
  "firstName": "string (required)",
  "lastName": "string (required)",
  "email": "string (required, valid email)",
  "phone": "string (optional)",
  "age": "number (optional)"
}
```

#### POST /submit-contact
Submit contact form.

**Request Body:**
```json
{
  "contactName": "string (required)",
  "contactEmail": "string (required, valid email)",
  "subject": "string (required)",
  "message": "string (required)"
}
```

#### POST /submit-registration
Submit user registration form.

**Request Body:**
```json
{
  "username": "string (required, unique)",
  "regEmail": "string (required, valid email, unique)",
  "password": "string (required, min 6 chars)",
  "confirmPassword": "string (required, must match password)",
  "country": "string (required)"
}
```

### API Response Format

**Success Response:**
```json
{
  "success": true,
  "data": [...],
  "counts": {
    "personal": 5,
    "contact": 3,
    "registration": 2
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message"
}
```

## Customization

### Adding New Forms
1. Add HTML form to `views/index.ejs`
2. Create POST route in `server.js`
3. Add validation logic
4. Update the in-memory storage

### Styling
- Modify CSS in `views/index.ejs` within the `<style>` tags
- Add external CSS files in a `public` directory for static file serving

### Database Integration
Replace in-memory storage with a database:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL with mysql2
- SQLite with sqlite3

## Security Considerations

⚠️ **Important:** This is a demo application. For production use:

1. **Hash passwords** using bcrypt or similar
2. **Implement CSRF protection**
3. **Add input sanitization** to prevent XSS
4. **Use HTTPS** in production
5. **Implement rate limiting**
6. **Add proper authentication and authorization**
7. **Use environment variables** for sensitive configuration
8. **Implement proper logging**

## Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Kill process using port 3000
   npx kill-port 3000
   ```

2. **Dependencies not installed:**
   ```bash
   npm install
   ```

3. **Node.js version too old:**
   - Update to Node.js 14.0.0 or higher
   - Use nvm to manage Node.js versions

### Debug Mode
Set environment variable for detailed logging:
```bash
DEBUG=* npm start
```

## License

MIT License - feel free to use this project for learning and development purposes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy coding! 🚀**

