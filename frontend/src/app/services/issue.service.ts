import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue, IssuesResponse, CreateIssueRequest, UpdateIssueRequest } from '../models/issue.model';

@Injectable({
    providedIn: 'root'
})
export class IssueService {
    private apiUrl = 'http://localhost:5000/api';

    constructor(private http: HttpClient) { }

    // Health check
    healthCheck(): Observable<{ status: string }> {
        return this.http.get<{ status: string }>(`${this.apiUrl}/health`);
    }

    // Get all issues with filters, search, sort, and pagination
    getIssues(params?: {
        search?: string;
        status?: string;
        priority?: string;
        assignee?: string;
        sortBy?: string;
        sortOrder?: string;
        page?: number;
        pageSize?: number;
    }): Observable<IssuesResponse> {
        let httpParams = new HttpParams();

        if (params) {
            if (params.search) httpParams = httpParams.set('search', params.search);
            if (params.status) httpParams = httpParams.set('status', params.status);
            if (params.priority) httpParams = httpParams.set('priority', params.priority);
            if (params.assignee) httpParams = httpParams.set('assignee', params.assignee);
            if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
            if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
            if (params.page) httpParams = httpParams.set('page', params.page.toString());
            if (params.pageSize) httpParams = httpParams.set('pageSize', params.pageSize.toString());
        }

        return this.http.get<IssuesResponse>(`${this.apiUrl}/issues`, { params: httpParams });
    }

    // Get single issue
    getIssue(id: string): Observable<Issue> {
        return this.http.get<Issue>(`${this.apiUrl}/issues/${id}`);
    }

    // Create new issue
    createIssue(issue: CreateIssueRequest): Observable<Issue> {
        return this.http.post<Issue>(`${this.apiUrl}/issues`, issue);
    }

    // Update issue
    updateIssue(id: string, issue: UpdateIssueRequest): Observable<Issue> {
        return this.http.put<Issue>(`${this.apiUrl}/issues/${id}`, issue);
    }
}
