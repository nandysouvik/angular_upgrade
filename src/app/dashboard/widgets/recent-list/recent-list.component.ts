import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-recent-list',
  template: `
    <div class="recent-card">
      <h3>Recent Activities</h3>
      <ul>
        <li *ngFor="let item of (items || [])">{{ item }}</li>
      </ul>
    </div>
  `,
  styleUrls: ['./recent-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecentListComponent {
  @Input() items: string[] | null = [];
}