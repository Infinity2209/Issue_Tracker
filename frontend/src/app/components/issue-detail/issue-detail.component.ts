import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { Issue, IssueStatus, IssuePriority } from '../../models/issue.model';
import { IssueService } from '../../services/issue.service';
import { EditIssueDialogComponent } from '../edit-issue-dialog/edit-issue-dialog.component';

@Component({
    selector: 'app-issue-detail',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatChipsModule,
        MatDividerModule,
        MatProgressSpinnerModule,
        MatDialogModule
    ],
    templateUrl: './issue-detail.component.html',
    styleUrls: ['./issue-detail.component.css']
})
export class IssueDetailComponent implements OnInit {
    issue: Issue | null = null;
    isLoading = false;
    issueId: string = '';

    statusOptions = Object.values(IssueStatus);
    priorityOptions = Object.values(IssuePriority);

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private issueService: IssueService,
        private dialog: MatDialog
    ) { }

    ngOnInit(): void {
        this.issueId = this.route.snapshot.paramMap.get('id') || '';
        if (this.issueId) {
            this.loadIssue();
        }
    }

    loadIssue(): void {
        this.isLoading = true;
        this.issueService.getIssue(this.issueId).subscribe({
            next: (issue: Issue) => {
                this.issue = issue;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading issue:', error);
                this.isLoading = false;
            }
        });
    }

    goBack(): void {
        this.router.navigate(['/issues']);
    }

    editIssue(): void {
        if (this.issue) {
            const dialogRef = this.dialog.open(EditIssueDialogComponent, {
                width: '600px',
                data: { issue: this.issue }
            });

            dialogRef.afterClosed().subscribe((result: Issue | undefined) => {
                if (result) {
                    // Issue was updated successfully, refresh the current issue
                    console.log('Issue updated:', result);
                    this.loadIssue(); // Reload the issue to get updated data
                }
            });
        }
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

    getStatusIcon(status: IssueStatus): string {
        switch (status) {
            case IssueStatus.OPEN: return 'radio_button_unchecked';
            case IssueStatus.IN_PROGRESS: return 'sync';
            case IssueStatus.CLOSED: return 'check_circle';
            default: return 'help';
        }
    }

    getPriorityIcon(priority: IssuePriority): string {
        switch (priority) {
            case IssuePriority.HIGH: return 'arrow_upward';
            case IssuePriority.MEDIUM: return 'remove';
            case IssuePriority.LOW: return 'arrow_downward';
            default: return 'help';
        }
    }

    formatDate(dateString: string): string {
        return new Date(dateString).toLocaleString();
    }
}
