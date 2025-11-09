import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class DataService {
  getStats() {
    return of([
      { label: 'Projects', value: 14 },
      { label: 'Clients', value: 6 },
      { label: 'Tasks', value: 87 },
    ]).pipe(delay(1000));
  }

  getRecentActivities() {
    return of([
      'Updated HR Dashboard',
      'Fixed API bug',
      'Reviewed PR #42',
      'Met with product team',
    ]).pipe(delay(1200));
  }
}