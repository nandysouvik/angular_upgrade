import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { StatsCardComponent } from './widgets/stats-card/stats-card.component';
import { ChartWidgetComponent } from './widgets/chart-widget/chart-widget.component';
import { RecentListComponent } from './widgets/recent-list/recent-list.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    DashboardComponent,
    StatsCardComponent,
    ChartWidgetComponent,
    RecentListComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild([{ path: '', component: DashboardComponent }])
  ]
})
export class DashboardModule {}

