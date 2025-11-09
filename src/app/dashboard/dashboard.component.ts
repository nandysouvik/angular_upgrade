import { Component, OnInit } from '@angular/core';
import { DataService } from '../core/data.service';
import { FormBuilder } from '@angular/forms';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  stats$ = this.data.getStats();
  recent$ = this.data.getRecentActivities().pipe(
    map((items) => items ?? []) // 👈 ensure always array
  );

  feedbackForm = this.fb.group({
    feedback: [''],
  });

  constructor(private data: DataService, private fb: FormBuilder) {}
  ngOnInit() {}
}