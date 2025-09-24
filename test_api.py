import requests
import json

# Test the API endpoints
base_url = "http://localhost:5000/api"


def test_health():
    print("Testing health endpoint...")
    response = requests.get(f"{base_url}/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()


def test_get_issues():
    print("Testing get issues endpoint...")
    response = requests.get(f"{base_url}/issues")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()


def test_create_issue():
    print("Testing create issue endpoint...")
    issue_data = {
        "title": "Test Issue",
        "description": "This is a test issue",
        "status": "open",
        "priority": "medium",
        "assignee": "John Doe",
    }
    response = requests.post(f"{base_url}/issues", json=issue_data)
    print(f"Status: {response.status_code}")
    if response.status_code == 201:
        issue = response.json()
        print(f"Created issue: {issue}")
        return issue.get("id")
    else:
        print(f"Error: {response.text}")
    print()


def test_get_issue(issue_id):
    print(f"Testing get issue {issue_id} endpoint...")
    response = requests.get(f"{base_url}/issues/{issue_id}")
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        issue = response.json()
        print(f"Issue: {issue}")
    else:
        print(f"Error: {response.text}")
    print()


def test_update_issue(issue_id):
    print(f"Testing update issue {issue_id} endpoint...")
    update_data = {
        "title": "Updated Test Issue",
        "status": "in_progress",
        "priority": "high",
    }
    response = requests.put(f"{base_url}/issues/{issue_id}", json=update_data)
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        issue = response.json()
        print(f"Updated issue: {issue}")
    else:
        print(f"Error: {response.text}")
    print()


def test_search_and_filter():
    print("Testing search and filter functionality...")
    # Test search
    response = requests.get(f"{base_url}/issues?search=Test")
    print(f"Search 'Test' - Status: {response.status_code}")
    print(f"Results: {response.json()}")
    print()

    # Test filter by status
    response = requests.get(f"{base_url}/issues?status=open")
    print(f"Filter 'open' - Status: {response.status_code}")
    print(f"Results: {response.json()}")
    print()

    # Test sorting
    response = requests.get(f"{base_url}/issues?sortBy=title&sortOrder=desc")
    print(f"Sort by title desc - Status: {response.status_code}")
    print(f"Results: {response.json()}")
    print()


if __name__ == "__main__":
    test_health()
    test_get_issues()

    # Create an issue for further testing
    issue_id = test_create_issue()

    if issue_id:
        test_get_issue(issue_id)
        test_update_issue(issue_id)
        test_search_and_filter()
