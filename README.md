# TaskMate Web - Authentication System

A React-based task management application with a complete authentication system that stores user data locally.

## Features

### 🔐 Authentication System
- **Login Screen**: Secure login with email and password validation
- **Registration Screen**: User registration with comprehensive form validation
- **Local Storage**: All user data is stored securely in browser's localStorage
- **Session Management**: Automatic session persistence and logout functionality
- **User Profile**: Display user information with logout option

### 🎨 Modern UI/UX
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Form validation with real-time feedback
- Loading states and error handling

### 📱 Task Management
- Add, edit, and delete tasks
- Theme customization
- Local storage for task persistence
- User-specific task management

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd taskmateweb
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Account

For testing purposes, a demo account is automatically created:

- **Email**: `demo@example.com`
- **Password**: `demo123`

## Authentication Flow

### 1. Registration
- Navigate to the registration screen
- Fill in your full name, email, and password
- Password must be at least 6 characters
- Email must be in valid format
- Passwords must match in confirmation field

### 2. Login
- Use your registered email and password
- Or use the demo account credentials
- Invalid credentials will show error messages

### 3. User Session
- Once logged in, your session persists across browser refreshes
- User information is displayed in the header
- Click on your profile to see user details and logout option

### 4. Logout
- Click on your profile in the header
- Select "Sign Out" from the dropdown menu
- This will clear your session and return to the login screen

## Data Storage

### Local Storage Structure
```javascript
// Users data
localStorage.getItem('users') // Array of user objects

// Current user session
localStorage.getItem('currentUser') // Current logged-in user

// User tasks
localStorage.getItem('tasklist') // Array of task objects

// App theme
localStorage.getItem('theme') // Current theme setting
```

### User Object Structure
```javascript
{
  id: "unique-user-id",
  name: "User Full Name",
  email: "user@example.com",
  password: "hashed-password",
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## Components Structure

```
src/
├── components/
│   ├── Auth.js          # Main authentication wrapper
│   ├── Login.js         # Login form component
│   ├── Register.js      # Registration form component
│   ├── UserProfile.js   # User profile dropdown
│   ├── Auth.css         # Authentication styles
│   ├── UserProfile.css  # User profile styles
│   └── ...              # Other existing components
├── utils/
│   └── demoData.js      # Demo user utilities
└── App.js               # Main app with auth integration
```

## Form Validation

### Login Validation
- Email is required and must be valid format
- Password is required and minimum 6 characters
- Invalid credentials show error message

### Registration Validation
- Full name is required (minimum 2 characters)
- Email is required and must be valid format
- Password is required (minimum 6 characters)
- Password confirmation must match
- Email must not already be registered

## Security Features

- **Password Validation**: Minimum length requirements
- **Email Validation**: Proper email format checking
- **Duplicate Prevention**: Prevents duplicate email registrations
- **Session Management**: Secure session handling
- **Data Persistence**: Local storage with proper cleanup

## Customization

### Adding New Users
You can add new users programmatically:

```javascript
import { addDemoUser } from './utils/demoData';

// Add demo user
addDemoUser();
```

### Clearing Data
For testing purposes, you can clear all user data:

```javascript
import { clearAllUsers } from './utils/demoData';

// Clear all users
clearAllUsers();
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Project Structure

The authentication system is fully integrated with the existing task management functionality. Users can:

1. Register or login
2. Manage their tasks
3. Customize themes
4. Logout securely

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
