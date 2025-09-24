import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IssueService } from '../../services/issue.service';
import { Issue, IssueStatus, IssuePriority } from '../../models/issue.model';

@Component({
    selector: 'app-edit-issue-dialog',
    standalone: true,
    imports: [
        CommonModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        ReactiveFormsModule
    ],
    templateUrl: './edit-issue-dialog.component.html',
    styleUrls: ['./edit-issue-dialog.component.css']
})
export class EditIssueDialogComponent implements OnInit {
    issueForm: FormGroup;
    isLoading = false;
    statusOptions = Object.values(IssueStatus);
    priorityOptions = Object.values(IssuePriority);

    constructor(
        private dialogRef: MatDialogRef<EditIssueDialogComponent>,
        private fb: FormBuilder,
        private issueService: IssueService,
        @Inject(MAT_DIALOG_DATA) public data: { issue: Issue }
    ) {
        this.issueForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', [Validators.required, Validators.minLength(10)]],
            status: [IssueStatus.OPEN],
            priority: [IssuePriority.MEDIUM],
            assignee: ['']
        });
    }

    ngOnInit(): void {
        // Pre-populate form with existing issue data
        if (this.data.issue) {
            this.issueForm.patchValue({
                title: this.data.issue.title,
                description: this.data.issue.description,
                status: this.data.issue.status,
                priority: this.data.issue.priority,
                assignee: this.data.issue.assignee
            });
        }
    }

    onSubmit(): void {
        if (this.issueForm.valid && this.data.issue) {
            this.isLoading = true;
            const formValue = this.issueForm.value;

            this.issueService.updateIssue(this.data.issue.id, {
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
                    console.error('Error updating issue:', error);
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
}
