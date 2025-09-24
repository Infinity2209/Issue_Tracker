export interface Issue {
    id: string;
    title: string;
    description: string;
    status: IssueStatus;
    priority: IssuePriority;
    assignee: string;
    createdAt: string;
    updatedAt: string;
}

export enum IssueStatus {
    OPEN = 'open',
    IN_PROGRESS = 'in_progress',
    CLOSED = 'closed'
}

export enum IssuePriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

export interface IssuesResponse {
    issues: Issue[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface CreateIssueRequest {
    title: string;
    description: string;
    status?: IssueStatus;
    priority?: IssuePriority;
    assignee?: string;
}

export interface UpdateIssueRequest {
    title?: string;
    description?: string;
    status?: IssueStatus;
    priority?: IssuePriority;
    assignee?: string;
}
