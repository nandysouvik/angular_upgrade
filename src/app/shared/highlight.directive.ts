import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  constructor(private el: ElementRef, private r: Renderer2) {}

  @HostListener('mouseenter') onEnter() {
    this.r.setStyle(this.el.nativeElement, 'transform', 'scale(1.02)');
    this.r.setStyle(
      this.el.nativeElement,
      'boxShadow',
      '0 2px 10px rgba(0,0,0,0.2)'
    );
    this.r.setStyle(
      this.el.nativeElement,
      'padding',
      '10px'
    );
  }
  @HostListener('mouseleave') onLeave() {
    this.r.removeStyle(this.el.nativeElement, 'transform');
    this.r.removeStyle(this.el.nativeElement, 'boxShadow');
  }
}