import json
import uuid
from datetime import datetime, timedelta
import random

# Existing issues
existing_issues = [
    {
        "id": "010a2e0a-392e-486f-976e-a04c49f2d085",
        "title": "Fix login authentication bug",
        "description": "Users are unable to login with valid credentials. Need to investigate the authentication flow.",
        "status": "open",
        "priority": "high",
        "assignee": "John Doe",
        "createdAt": "2025-09-23T13:05:03.106075",
        "updatedAt": "2025-09-23T13:05:03.106075"
    },
    {
        "id": "f4f4fa7b-f6ff-41e1-9e54-b97292d2b7f9",
        "title": "Implement dark mode toggle",
        "description": "Add a dark mode toggle button in the header for better user experience.",
        "status": "in_progress",
        "priority": "medium",
        "assignee": "Jane Smith",
        "createdAt": "2025-09-23T13:05:03.106075",
        "updatedAt": "2025-09-23T13:05:03.106075"
    },
    {
        "id": "14f846d3-c295-44d4-8710-7731f8097c63",
        "title": "Update user profile page",
        "description": "Redesign the user profile page with new layout and additional fields.",
        "status": "closed",
        "priority": "low",
        "assignee": "Bob Johnson",
        "createdAt": "2025-09-23T13:05:03.106075",
        "updatedAt": "2025-09-23T13:05:03.106075"
    },
    {
        "id": "fb1b6165-9e48-4224-ba23-e064b471452e",
        "title": "Optimize database queries",
        "description": "Performance issues with slow database queries on the dashboard page.",
        "status": "open",
        "priority": "high",
        "assignee": "Alice Brown",
        "createdAt": "2025-09-23T13:05:03.106075",
        "updatedAt": "2025-09-23T13:05:03.106075"
    },
    {
        "id": "e9dc0115-6c54-46de-8165-f75267320a59",
        "title": "Add export functionality",
        "description": "Allow users to export their data in CSV and PDF formats.",
        "status": "in_progress",
        "priority": "medium",
        "assignee": "Charlie Wilson",
        "createdAt": "2025-09-23T13:05:03.106075",
        "updatedAt": "2025-09-23T13:05:03.106075"
    }
]

# Generate 40+ new dummy issues
assignees = [
    'John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson',
    'Diana Davis', 'Eve Foster', 'Frank Garcia', 'Grace Harris', 'Henry Jackson',
    'Ivy King', 'Jack Lewis', 'Kate Miller', 'Leo Nelson', 'Mia Olson',
    'Noah Parker', 'Olivia Quinn', 'Paul Roberts', 'Quinn Stevens', 'Ryan Taylor'
]
statuses = ['open', 'in_progress', 'closed']
priorities = ['low', 'medium', 'high']

titles = [
    'Fix mobile responsiveness issues',
    'Implement user notification system',
    'Add search functionality to issues list',
    'Improve error handling in API endpoints',
    'Update documentation for new features',
    'Fix memory leak in background processes',
    'Add unit tests for critical components',
    'Implement caching mechanism',
    'Optimize image loading performance',
    'Add multi-language support',
    'Fix accessibility issues',
    'Implement real-time updates',
    'Add data validation to forms',
    'Improve security measures',
    'Fix cross-browser compatibility',
    'Add analytics tracking',
    'Implement backup system',
    'Fix email notification bugs',
    'Add user role management',
    'Improve database indexing',
    'Fix API rate limiting',
    'Add file upload functionality',
    'Implement password reset feature',
    'Fix timezone handling issues',
    'Add audit logging',
    'Improve error messages',
    'Fix pagination issues',
    'Add keyboard shortcuts',
    'Implement dark mode for mobile',
    'Fix SSL certificate issues',
    'Add API versioning',
    'Improve loading states',
    'Fix form validation errors',
    'Add progress indicators',
    'Implement auto-save functionality',
    'Fix memory usage optimization',
    'Add export to Excel feature',
    'Improve search performance',
    'Fix mobile navigation bugs',
    'Add theme customization options'
]

descriptions = [
    'The application does not display correctly on mobile devices. Need to fix CSS and layout issues.',
    'Users should receive notifications for important updates and events in the system.',
    'Add a search bar to filter issues by title, status, assignee, or priority.',
    'API endpoints need better error handling and appropriate HTTP status codes.',
    'Update all documentation to reflect the latest changes and new features.',
    'Background processes are consuming too much memory. Need to optimize resource usage.',
    'Write comprehensive unit tests for all critical components and services.',
    'Implement caching to improve application performance and reduce database load.',
    'Images are loading slowly, causing poor user experience. Need optimization.',
    'Add support for multiple languages to make the app accessible globally.',
    'Several accessibility features are missing or not working properly.',
    'Implement real-time updates using WebSockets for better user experience.',
    'Add proper validation to all forms to prevent invalid data submission.',
    'Review and improve security measures across the application.',
    'The application has compatibility issues with certain browsers.',
    'Add tracking for user interactions and application usage.',
    'Implement automatic backup system for data protection.',
    'Email notifications are not being sent correctly. Need to debug the system.',
    'Add role-based access control for different user types.',
    'Database queries are slow due to missing or incorrect indexes.',
    'API rate limiting is not working as expected, causing issues.',
    'Allow users to upload files and attachments to issues.',
    'Implement secure password reset functionality for users.',
    'Timezone handling is causing incorrect timestamps in the application.',
    'Add logging for all important actions and changes in the system.',
    'Error messages are not user-friendly and need improvement.',
    'Pagination is not working correctly on large datasets.',
    'Add keyboard shortcuts for common actions to improve productivity.',
    'Dark mode implementation is incomplete on mobile devices.',
    'SSL certificate configuration issues are causing security warnings.',
    'Add versioning to API endpoints for backward compatibility.',
    'Add proper loading states and spinners for better UX.',
    'Form validation is showing incorrect error messages.',
    'Add progress indicators for long-running operations.',
    'Implement auto-save functionality to prevent data loss.',
    'Optimize memory usage in the application.',
    'Add ability to export data to Excel format.',
    'Search functionality is slow and needs performance improvements.',
    'Mobile navigation has bugs and usability issues.',
    'Add options for users to customize themes and appearance.'
]

# Generate new issues
new_issues = []
base_date = datetime.now()

for i in range(40):
    created_date = base_date - timedelta(days=random.randint(0, 30))
    updated_date = created_date + timedelta(days=random.randint(0, 10))

    issue = {
        "id": str(uuid.uuid4()),
        "title": random.choice(titles),
        "description": random.choice(descriptions),
        "status": random.choice(statuses),
        "priority": random.choice(priorities),
        "assignee": random.choice(assignees),
        "createdAt": created_date.isoformat(),
        "updatedAt": updated_date.isoformat()
    }
    new_issues.append(issue)

# Combine existing and new issues
all_issues = existing_issues + new_issues

# Write to file
with open('issues.json', 'w') as f:
    json.dump(all_issues, f, indent=2)

print(f"Generated {len(new_issues)} new issues. Total issues: {len(all_issues)}")
