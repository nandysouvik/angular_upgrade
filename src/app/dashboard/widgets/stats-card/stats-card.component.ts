import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  template: `<div class="stats-card" appHighlight>
    <h3>{{ label }}</h3>
    <p>{{ value }}</p>
  </div>`,
  styleUrls: ['./stats-card.component.scss'],
})
export class StatsCardComponent {
  @Input() label!: string;
  @Input() value!: number;
}
