import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface UiState {
  dark: boolean;
  sidebarCollapsed: boolean;
}

@Injectable({ providedIn: 'root' })
export class UiStateService {
  // --- BehaviorSubject holds global UI state ---
  private readonly _uiState = new BehaviorSubject<UiState>({
    dark: false,
    sidebarCollapsed: false,
  });

  // expose as observable for components
  readonly uiState$: Observable<UiState> = this._uiState.asObservable();

  // --- toggle methods ---
  toggleDark(): void {
    const s = this._uiState.value;
    this._uiState.next({ ...s, dark: !s.dark });
  }

  toggleSidebar(): void {
    const s = this._uiState.value;
    this._uiState.next({ ...s, sidebarCollapsed: !s.sidebarCollapsed });
  }

  // (optional) snapshot getter
  get snapshot(): UiState {
    return this._uiState.value;
  }
}