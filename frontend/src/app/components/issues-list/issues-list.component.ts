import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CreateIssueDialogComponent } from '../create-issue-dialog/create-issue-dialog.component';
import { EditIssueDialogComponent } from '../edit-issue-dialog/edit-issue-dialog.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Issue, IssueStatus, IssuePriority, IssuesResponse } from '../../models/issue.model';
import { IssueService } from '../../services/issue.service';

@Component({
    selector: 'app-issues-list',
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatPaginatorModule,
        MatSortModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatChipsModule,
        MatProgressSpinnerModule,
        MatDialogModule,
        ReactiveFormsModule
    ],
    templateUrl: './issues-list.component.html',
    styleUrls: ['./issues-list.component.css']
})
export class IssuesListComponent implements OnInit, AfterViewInit {
    displayedColumns: string[] = ['id', 'title', 'status', 'priority', 'assignee', 'updatedAt', 'actions'];
    dataSource = new MatTableDataSource<Issue>();
    issues: Issue[] = [];
    totalIssues = 0;
    isLoading = false;

    // Pagination state
    currentPage = 0;
    currentPageSize = 10;

    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

    filterForm: FormGroup;
    statusOptions = Object.values(IssueStatus);
    priorityOptions = Object.values(IssuePriority);

    constructor(
        private issueService: IssueService,
        private dialog: MatDialog,
        private fb: FormBuilder,
        private router: Router
    ) {
        this.filterForm = this.fb.group({
            search: [''],
            status: [''],
            priority: [''],
            assignee: [''],
            sortBy: ['updatedAt']
        });
    }

    ngOnInit(): void {
        // Don't load issues here - wait for ViewChild to be ready
    }

    ngAfterViewInit(): void {
        // Configure paginator if available
        if (this.paginator) {
            this.paginator.pageSize = this.currentPageSize;
            this.paginator.pageIndex = this.currentPage;

            // Set up the data source with paginator and sort
            this.dataSource.paginator = this.paginator;
            this.dataSource.sort = this.sort;
        }

        // Now load issues after ViewChild is ready
        this.loadIssues();
    }

    loadIssues(): void {
        this.isLoading = true;
        const formValue = this.filterForm.value;

        // Use current paginator values with proper defaults
        const page = this.paginator ? (this.paginator.pageIndex + 1) : (this.currentPage + 1);
        const pageSize = this.paginator ? this.paginator.pageSize : this.currentPageSize;

        console.log('Loading issues with:', { page, pageSize, formValue }); // Debug log

        // Clean up filter values - send undefined/null for empty strings to avoid backend filtering issues
        const filters = {
            search: formValue.search?.trim() || undefined,
            status: formValue.status || undefined,
            priority: formValue.priority || undefined,
            assignee: formValue.assignee?.trim() || undefined,
            sortBy: formValue.sortBy || 'updatedAt',
            page: page,
            pageSize: pageSize
        };

        this.issueService.getIssues(filters).subscribe({
            next: (response: IssuesResponse) => {
                console.log('Issues response:', response); // Debug log
                
                this.issues = response.issues;
                this.totalIssues = response.total;
                
                // CRITICAL FIX: Don't set dataSource.data directly when using server-side pagination
                // Only set the current page data
                this.dataSource.data = this.issues;

                // Update paginator properties - trigger change detection for display update
                if (this.paginator) {
                    // Update length and trigger change detection
                    this.paginator.length = response.total;

                    // Force change detection by updating pageIndex (this triggers display update)
                    const currentPageIndex = this.paginator.pageIndex;
                    this.paginator.pageIndex = currentPageIndex;
                }

                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading issues:', error);
                this.isLoading = false;
            }
        });
    }

    onFilterChange(): void {
        // Reset to first page when filters change
        if (this.paginator) {
            this.paginator.pageIndex = 0;
        }
        this.loadIssues();
    }

    onPageChange(event: PageEvent): void {
        // This method is called by the template's (page) event
        console.log('Page changed:', event.pageIndex, event.pageSize);

        // Update component state
        this.currentPage = event.pageIndex;
        this.currentPageSize = event.pageSize;

        // Update paginator properties
        if (this.paginator) {
            this.paginator.pageIndex = event.pageIndex;
            this.paginator.pageSize = event.pageSize;
        }

        this.loadIssues();
    }

    onPageSizeChange(event: PageEvent): void {
        // This method is called when the user changes the page size
        console.log('Page size changed:', event.pageSize);

        // Update component state
        this.currentPage = 0; // Reset to first page
        this.currentPageSize = event.pageSize;

        // Reset to first page when page size changes
        if (this.paginator) {
            this.paginator.pageIndex = 0;
            this.paginator.pageSize = event.pageSize;
        }

        // Reload issues with new page size
        this.loadIssues();
    }

    clearFilters(): void {
        this.filterForm.reset({
            search: '',
            status: '',
            priority: '',
            assignee: '',
            sortBy: 'updatedAt'
        });

        if (this.paginator) {
            this.paginator.pageIndex = 0;
        }

        this.loadIssues();
    }

    onSortChange(): void {
        // Reset to first page when sort changes
        if (this.paginator) {
            this.paginator.pageIndex = 0;
        }
        this.loadIssues();
    }

    viewIssue(issue: Issue): void {
        this.router.navigate(['/issues', issue.id]);
    }

    createIssue(): void {
        const dialogRef = this.dialog.open(CreateIssueDialogComponent, {
            width: '600px',
            data: {}
        });

        dialogRef.afterClosed().subscribe((result: Issue | undefined) => {
            if (result) {
                // Issue was created successfully, refresh the list
                console.log('Issue created:', result);
                this.loadIssues();
            }
        });
    }

    editIssue(issue: Issue): void {
        const dialogRef = this.dialog.open(EditIssueDialogComponent, {
            width: '600px',
            data: { issue }
        });

        dialogRef.afterClosed().subscribe((result: Issue | undefined) => {
            if (result) {
                // Issue was updated successfully, refresh the list
                console.log('Issue updated:', result);
                this.loadIssues();
            }
        });
    }

    getStatusColor(status: IssueStatus): string {
        switch (status) {
            case IssueStatus.OPEN: return 'primary';
            case IssueStatus.IN_PROGRESS: return 'accent';
            case IssueStatus.CLOSED: return 'warn';
            default: return 'basic';
        }
    }

    getPriorityColor(priority: IssuePriority): string {
        switch (priority) {
            case IssuePriority.HIGH: return 'warn';
            case IssuePriority.MEDIUM: return 'accent';
            case IssuePriority.LOW: return 'primary';
            default: return 'basic';
        }
    }
}