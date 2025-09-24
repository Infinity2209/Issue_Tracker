# Issue Tracker Application

A modern, full-stack Issue Tracker application built with **Python Flask** backend and **Angular** frontend. Features a beautiful, responsive UI with comprehensive issue management capabilities including CRUD operations, search, filtering, sorting, and pagination.

![Issue Tracker Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=Issue+Tracker+Demo)

## ✨ Features

### 🔧 Backend (Python Flask)
- **RESTful API**: Complete REST API for issue management
- **CRUD Operations**: Create, Read, Update, Delete issues
- **Advanced Search**: Search issues by title, description, or assignee
- **Filtering**: Filter by status, priority, and assignee
- **Sorting**: Sort by any field (title, status, priority, dates)
- **Pagination**: Efficient pagination for large datasets
- **JSON Storage**: Persistent data storage with automatic timestamps
- **CORS Support**: Cross-origin resource sharing enabled

### 🎨 Frontend (Angular)
- **Modern UI**: Beautiful, responsive Material Design interface
- **Issues Dashboard**: Comprehensive table view with sorting and filtering
- **Create/Edit Dialogs**: Intuitive forms with validation
- **Issue Details**: Detailed view with all issue information
- **Real-time Search**: Instant search with debouncing
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Loading States**: Smooth loading indicators and animations
- **Error Handling**: Comprehensive error handling and user feedback

## 🚀 Quick Start

### Prerequisites

Before running this application, make sure you have the following installed:

- **Python 3.8+** - [Download Python](https://python.org/downloads/)
- **Node.js 16+** - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download Git](https://git-scm.com/downloads)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd issue_tracker
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Run the backend server
python run.py
```

The backend server will start at `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window and run:

```bash
# Navigate to frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Start the development server
ng serve
```

The frontend application will be available at `http://localhost:4200`

## 📋 Detailed Setup Instructions

### Backend Setup (Detailed)

1. **Navigate to Backend Directory**:
   ```bash
   cd backend
   ```

2. **Create Virtual Environment** (Recommended):
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Server**:
   ```bash
   python run.py
   ```

   You should see output like:
   ```
   * Running on http://127.0.0.1:5000/ (Press CTRL+C to quit)
   * Restarting with stat
   * Debugger is active!
   ```

### Frontend Setup (Detailed)

1. **Navigate to Frontend Directory**:
   ```bash
   cd frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

   This will install all required Angular dependencies.

3. **Start Development Server**:
   ```bash
   ng serve
   ```

   You should see output like:
   ```
   ** Angular Live Development Server is listening on 0.0.0.0:4200, open your browser on http://localhost:4200/ **
   ```

## 🔧 Configuration

### Backend Configuration

The backend uses the following default configuration:
- **Host**: `127.0.0.1`
- **Port**: `5000`
- **Debug Mode**: Enabled
- **Data Storage**: `issues.json` in the backend directory

### Frontend Configuration

The frontend is configured to connect to the backend at:
- **API Base URL**: `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/health` | Health check | None |
| `GET` | `/issues` | Get all issues | Query params |
| `GET` | `/issues/:id` | Get single issue | None |
| `POST` | `/issues` | Create new issue | Issue data |
| `PUT` | `/issues/:id` | Update issue | Issue data |

### Query Parameters (for GET /issues)

- `search` - Search term (searches title, description, assignee)
- `status` - Filter by status (open, in_progress, closed)
- `priority` - Filter by priority (low, medium, high)
- `assignee` - Filter by assignee
- `sortBy` - Sort field (title, status, priority, createdAt, updatedAt)
- `sortOrder` - Sort order (asc, desc)
- `page` - Page number (default: 1)
- `pageSize` - Items per page (default: 10)

### Issue Data Structure

```json
{
  "id": "uuid-string",
  "title": "Issue title",
  "description": "Issue description",
  "status": "open|in_progress|closed",
  "priority": "low|medium|high",
  "assignee": "Assignee name",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🛠️ Development

### Project Structure

```
issue_tracker/
├── backend/                    # Python Flask API
│   ├── app/
│   │   ├── __init__.py
│   │   ├── models.py          # Issue model and enums
│   │   ├── routes.py          # API routes
│   │   └── utils.py           # Utility functions
│   ├── requirements.txt       # Python dependencies
│   ├── run.py                 # Flask application entry point
│   └── issues.json            # Data storage
├── frontend/                   # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Angular components
│   │   │   ├── services/      # Angular services
│   │   │   └── models/        # TypeScript interfaces
│   │   ├── assets/            # Static assets
│   │   └── index.html         # Main HTML file
│   ├── angular.json           # Angular configuration
│   ├── package.json           # Node.js dependencies
│   └── tsconfig.json          # TypeScript configuration
└── README.md                  # This file
```

### Available Scripts

#### Backend
```bash
# Run in development mode
python run.py

# Run with different port
python run.py --port 3000
```

#### Frontend
```bash
# Start development server
ng serve

# Build for production
ng build

# Run tests
ng test

# Run linting
ng lint
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process using port 5000 (backend)
   npx kill-port 5000

   # Kill process using port 4200 (frontend)
   npx kill-port 4200
   ```

2. **Python Dependencies Not Installing**
   ```bash
   # Upgrade pip
   pip install --upgrade pip

   # Install specific versions
   pip install flask==2.3.3 flask-cors==4.0.0
   ```

3. **Node.js Dependencies Not Installing**
   ```bash
   # Clear npm cache
   npm cache clean --force

   # Use yarn instead
   yarn install
   ```

4. **CORS Errors**
   - Make sure the backend is running
   - Check that the frontend is connecting to the correct backend URL

5. **Module Not Found Errors**
   ```bash
   # Reinstall all dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

### Getting Help

If you encounter issues:

1. Check the browser console for JavaScript errors
2. Check the terminal for Python/Flask errors
3. Verify all prerequisites are installed
4. Ensure both backend and frontend are running
5. Check that ports 4200 and 5000 are available

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Flask](https://flask.palletsprojects.com/) and [Angular](https://angular.io/)
- UI components from [Angular Material](https://material.angular.io/)
- Icons from [Material Icons](https://fonts.google.com/icons)

## 📞 Support

If you have any questions or need help, please:

1. Check the troubleshooting section above
2. Search existing issues on GitHub
3. Create a new issue with detailed information about your problem

---

**Happy coding! 🎉**
