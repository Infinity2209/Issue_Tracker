import uuid
from datetime import datetime
from typing import Dict, Any
from enum import Enum


class IssueStatus(str, Enum):
    OPEN = "open"
    IN_PROGRESS = "in_progress"
    CLOSED = "closed"


class IssuePriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class Issue:
    def __init__(
        self,
        title: str,
        description: str,
        status: IssueStatus = IssueStatus.OPEN,
        priority: IssuePriority = IssuePriority.MEDIUM,
        assignee: str = "",
    ):
        self.id = str(uuid.uuid4())
        self.title = title
        self.description = description
        self.status = status
        self.priority = priority
        self.assignee = assignee
        self.createdAt = datetime.utcnow()
        self.updatedAt = datetime.utcnow()

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "status": self.status.value,
            "priority": self.priority.value,
            "assignee": self.assignee,
            "createdAt": self.createdAt.isoformat(),
            "updatedAt": self.updatedAt.isoformat(),
        }

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Issue":
        issue = cls(
            title=data["title"],
            description=data["description"],
            status=IssueStatus(data["status"]),
            priority=IssuePriority(data["priority"]),
            assignee=data.get("assignee", ""),
        )
        issue.id = data["id"]
        issue.createdAt = datetime.fromisoformat(data["createdAt"])
        issue.updatedAt = datetime.fromisoformat(data["updatedAt"])
        return issue

    def update(self, data: Dict[str, Any]):
        self.title = data.get("title", self.title)
        self.description = data.get("description", self.description)
        self.status = IssueStatus(data.get("status", self.status.value))
        self.priority = IssuePriority(data.get("priority", self.priority.value))
        self.assignee = data.get("assignee", self.assignee)
        self.updatedAt = datetime.utcnow()
