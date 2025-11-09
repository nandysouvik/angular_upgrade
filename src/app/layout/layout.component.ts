import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { UiStateService, UiState } from '../core/ui-state.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent implements OnInit {
  uiState$!: Observable<UiState>;

  constructor(private ui: UiStateService) {}

  ngOnInit(): void {
    this.uiState$ = this.ui.uiState$;
  }

  toggleDark(): void {
    this.ui.toggleDark();
  }

  toggleSidebar(): void {
    this.ui.toggleSidebar();
  }
}