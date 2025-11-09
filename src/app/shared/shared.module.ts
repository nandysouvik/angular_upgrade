// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './highlight.directive';
import { TruncatePipe } from './truncate.pipe';

@NgModule({
  declarations: [HighlightDirective, TruncatePipe],
  imports: [CommonModule],
  exports: [HighlightDirective, TruncatePipe, CommonModule], // ✅ make reusable
})
export class SharedModule {}
