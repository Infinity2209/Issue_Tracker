import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule],
    template: `
    <mat-toolbar color="primary">
      <span>Issue Tracker</span>
      <span class="spacer"></span>
      <button mat-icon-button routerLink="/issues">
        <mat-icon>list</mat-icon>
      </button>
    </mat-toolbar>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
    styles: [`
    .spacer {
      flex: 1 1 auto;
    }
    main {
      padding: 20px;
    }
  `]
})
export class AppComponent {
    title = 'issue-tracker';
}
