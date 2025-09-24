from flask import Blueprint, request, jsonify
from .models import Issue, IssueStatus, IssuePriority
import json
import os

api_bp = Blueprint("api", __name__)

# In-memory storage for issues (in production, use a database)
issues_db = {}
DB_FILE = "issues.json"


def load_issues():
    """Load issues from JSON file"""
    global issues_db
    if os.path.exists(DB_FILE):
        try:
            with open(DB_FILE, "r") as f:
                data = json.load(f)
                issues_db = {}
                for issue_data in data:
                    issue = Issue.from_dict(issue_data)
                    issues_db[issue.id] = issue
        except Exception as e:
            print(f"Error loading issues: {e}")
            issues_db = {}

    # Add dummy data if no issues exist
    if not issues_db:
        create_dummy_data()


def create_dummy_data():
    """Create sample issues for testing"""
    global issues_db

    # Sample issues
    dummy_issues = [
        {
            "title": "Fix login authentication bug",
            "description": "Users are unable to login with valid credentials. Need to investigate the authentication flow.",
            "status": "open",
            "priority": "high",
            "assignee": "John Doe",
        },
        {
            "title": "Implement dark mode toggle",
            "description": "Add a dark mode toggle button in the header for better user experience.",
            "status": "in_progress",
            "priority": "medium",
            "assignee": "Jane Smith",
        },
        {
            "title": "Update user profile page",
            "description": "Redesign the user profile page with new layout and additional fields.",
            "status": "closed",
            "priority": "low",
            "assignee": "Bob Johnson",
        },
        {
            "title": "Optimize database queries",
            "description": "Performance issues with slow database queries on the dashboard page.",
            "status": "open",
            "priority": "high",
            "assignee": "Alice Brown",
        },
        {
            "title": "Add export functionality",
            "description": "Allow users to export their data in CSV and PDF formats.",
            "status": "in_progress",
            "priority": "medium",
            "assignee": "Charlie Wilson",
        },
    ]

    for issue_data in dummy_issues:
        issue = Issue(
            title=issue_data["title"],
            description=issue_data["description"],
            status=IssueStatus(issue_data["status"]),
            priority=IssuePriority(issue_data["priority"]),
            assignee=issue_data["assignee"],
        )
        issues_db[issue.id] = issue

    save_issues()
    print("Dummy data created successfully!")


def save_issues():
    """Save issues to JSON file"""
    try:
        with open(DB_FILE, "w") as f:
            issues_list = [issue.to_dict() for issue in issues_db.values()]
            json.dump(issues_list, f, indent=2)
    except Exception as e:
        print(f"Error saving issues: {e}")


# Load issues on startup
load_issues()


@api_bp.route("/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "ok"})


@api_bp.route("/issues", methods=["GET"])
def get_issues():
    """Get all issues with search, filter, sort, and pagination"""
    try:
        # Get query parameters
        search = request.args.get("search", "").lower()
        status_filter = request.args.get("status")
        priority_filter = request.args.get("priority")
        assignee_filter = request.args.get("assignee")
        sort_by = request.args.get("sortBy", "updatedAt")
        page = int(request.args.get("page", 1))
        page_size = int(request.args.get("pageSize", 10))

        # Filter issues
        filtered_issues = []
        for issue in issues_db.values():
            # Search filter
            if search and search not in issue.title.lower():
                continue

            # Status filter
            if status_filter and issue.status.value != status_filter:
                continue

            # Priority filter
            if priority_filter and issue.priority.value != priority_filter:
                continue

            # Assignee filter
            if assignee_filter and assignee_filter not in issue.assignee:
                continue

            filtered_issues.append(issue)

        # Sort issues (always descending order)
        if sort_by == "title":
            filtered_issues.sort(key=lambda x: x.title.lower(), reverse=True)
        elif sort_by == "status":
            filtered_issues.sort(key=lambda x: x.status.value, reverse=True)
        elif sort_by == "priority":
            priority_order = {"low": 1, "medium": 2, "high": 3}
            filtered_issues.sort(
                key=lambda x: priority_order[x.priority.value], reverse=True
            )
        elif sort_by == "assignee":
            filtered_issues.sort(
                key=lambda x: x.assignee.lower(), reverse=True
            )
        elif sort_by == "createdAt":
            filtered_issues.sort(key=lambda x: x.createdAt, reverse=True)
        else:  # updatedAt
            filtered_issues.sort(key=lambda x: x.updatedAt, reverse=True)

        # Pagination
        start_index = (page - 1) * page_size
        end_index = start_index + page_size
        paginated_issues = filtered_issues[start_index:end_index]

        # Convert to dict
        result = {
            "issues": [issue.to_dict() for issue in paginated_issues],
            "total": len(filtered_issues),
            "page": page,
            "pageSize": page_size,
            "totalPages": (len(filtered_issues) + page_size - 1) // page_size,
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route("/issues/<issue_id>", methods=["GET"])
def get_issue(issue_id):
    """Get a single issue by ID"""
    try:
        if issue_id not in issues_db:
            return jsonify({"error": "Issue not found"}), 404

        issue = issues_db[issue_id]
        return jsonify(issue.to_dict())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route("/issues", methods=["POST"])
def create_issue():
    """Create a new issue"""
    try:
        data = request.get_json()

        if not data or not data.get("title"):
            return jsonify({"error": "Title is required"}), 400

        # Create new issue
        issue = Issue(
            title=data["title"],
            description=data.get("description", ""),
            status=IssueStatus(data.get("status", "open")),
            priority=IssuePriority(data.get("priority", "medium")),
            assignee=data.get("assignee", ""),
        )

        # Save to database
        issues_db[issue.id] = issue
        save_issues()

        return jsonify(issue.to_dict()), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route("/issues/<issue_id>", methods=["PUT"])
def update_issue(issue_id):
    """Update an existing issue"""
    try:
        if issue_id not in issues_db:
            return jsonify({"error": "Issue not found"}), 404

        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        # Update issue
        issue = issues_db[issue_id]
        issue.update(data)
        save_issues()

        return jsonify(issue.to_dict())

    except Exception as e:
        return jsonify({"error": str(e)}), 500
