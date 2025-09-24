import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IssueService } from '../../services/issue.service';
import { IssueStatus, IssuePriority } from '../../models/issue.model';

@Component({
    selector: 'app-create-issue-dialog',
    standalone: true,
    imports: [
        CommonModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        MatChipsModule,
        ReactiveFormsModule
    ],
    templateUrl: './create-issue-dialog.component.html',
    styleUrls: ['./create-issue-dialog.component.css']
})
export class CreateIssueDialogComponent {
    issueForm: FormGroup;
    isLoading = false;
    statusOptions = Object.values(IssueStatus);
    priorityOptions = Object.values(IssuePriority);
    tags: string[] = [];

    constructor(
        private dialogRef: MatDialogRef<CreateIssueDialogComponent>,
        private fb: FormBuilder,
        private issueService: IssueService,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
        this.issueForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', [Validators.required, Validators.minLength(10)]],
            status: [IssueStatus.OPEN],
            priority: [IssuePriority.MEDIUM],
            assignee: ['']
        });
    }

    onSubmit(): void {
        if (this.issueForm.valid) {
            this.isLoading = true;
            const formValue = this.issueForm.value;

            this.issueService.createIssue({
                title: formValue.title,
                description: formValue.description,
                status: formValue.status,
                priority: formValue.priority,
                assignee: formValue.assignee || ''
            }).subscribe({
                next: (issue) => {
                    this.isLoading = false;
                    this.dialogRef.close(issue);
                },
                error: (error) => {
                    console.error('Error creating issue:', error);
                    this.isLoading = false;
                }
            });
        }
    }

    onCancel(): void {
        this.dialogRef.close();
    }

    getErrorMessage(fieldName: string): string {
        const field = this.issueForm.get(fieldName);
        if (field?.hasError('required')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
        }
        if (field?.hasError('minlength')) {
            const minLength = field.errors?.['minlength']?.requiredLength;
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${minLength} characters`;
        }
        return '';
    }

    getStatusIcon(status: IssueStatus): string {
        switch (status) {
            case IssueStatus.OPEN:
                return 'check_circle_outline';
            case IssueStatus.IN_PROGRESS:
                return 'schedule';
            case IssueStatus.CLOSED:
                return 'cancel';
            default:
                return 'help';
        }
    }

    getPriorityIcon(priority: IssuePriority): string {
        switch (priority) {
            case IssuePriority.HIGH:
                return 'arrow_upward';
            case IssuePriority.MEDIUM:
                return 'minus';
            case IssuePriority.LOW:
                return 'arrow_downward';
            default:
                return 'help';
        }
    }

    addTag(event: any): void {
        const value = (event.value || '').trim();
        if (value) {
            this.tags.push(value);
        }
        event.chipInput.clear();
    }

    removeTag(tag: string): void {
        const index = this.tags.indexOf(tag);
        if (index >= 0) {
            this.tags.splice(index, 1);
        }
    }
}
