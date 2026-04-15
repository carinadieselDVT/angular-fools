import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDodge]',
})
export class DodgeDirective {
  constructor(
    private el: ElementRef, // Gives direct access to the DOM element
    private renderer: Renderer2, // Avoids direct DOM manipulation
  ) {}

  // Set the transition once on page load,not on every hover
  ngOnInit() {
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.2s ease');
  }
  // @HostListener : used within directives or components to listen to DOM events on the host element
  @HostListener('mouseenter')
  onHover() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    // this.el.nativeElement refers to button
    this.renderer.setStyle(this.el.nativeElement, 'transform', `translate(${x}px, ${y}px)`);

    // Returns to default state after 3 seconds
    setTimeout(() => {
      this.renderer.setStyle(this.el.nativeElement, 'transform', 'translate(0, 0)');
    }, 1000);
  }
}
