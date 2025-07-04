import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

@Directive({
  selector: '[appCustomTooltip]'
})
export class CustomTooltipDirective
{
  @Input('appCustomTooltip') tooltipText: string = '';
  @Input('appCustomTooltipPosition') tooltipPosition: TooltipPosition = 'bottom';

  private tooltipElement: HTMLElement | null = null;
  private readonly defaultOffset = 10;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  @HostListener('mouseenter') onMouseEnter()
  {
    this.showTooltip();
  }

  @HostListener('mouseleave') onMouseLeave()
  {
    this.hideTooltip();
  }

  private showTooltip()
  {
    if (!this.tooltipText) return;

    this.tooltipElement = this.renderer.createElement('div');
    this.renderer.addClass(this.tooltipElement, 'custom-tooltip');
    this.renderer.setProperty(this.tooltipElement, 'textContent', this.tooltipText);
    this.renderer.appendChild(document.body, this.tooltipElement);

    this.positionTooltip();

    setTimeout(() =>
    {
      if (this.tooltipElement)
      {
        this.renderer.addClass(this.tooltipElement, 'is-visible');
      }
    }, 0);
  }

  private hideTooltip()
  {
    if (this.tooltipElement)
    {
      this.renderer.removeClass(this.tooltipElement, 'is-visible');

      setTimeout(() =>
      {
        if (this.tooltipElement)
        {
          this.renderer.removeChild(document.body, this.tooltipElement);
          this.tooltipElement = null;
        }
      }, 200);
    }
  }

  private positionTooltip()
  {
    if (!this.tooltipElement) return;

    const hostRect = this.el.nativeElement.getBoundingClientRect();
    const tooltipRect = this.tooltipElement.getBoundingClientRect();

    let topPx = 0;
    let leftPx = 0;

    switch (this.tooltipPosition)
    {
      case 'top':
        topPx = hostRect.top - tooltipRect.height - this.defaultOffset;
        leftPx = hostRect.left + (hostRect.width / 2) - (tooltipRect.width / 2);
        break;
      case 'bottom':
        topPx = hostRect.bottom + this.defaultOffset;
        leftPx = hostRect.left + (hostRect.width / 2) - (tooltipRect.width / 2);
        break;
      case 'left':
        topPx = hostRect.top + (hostRect.height / 2) - (tooltipRect.height / 2);
        leftPx = hostRect.left - tooltipRect.width - this.defaultOffset;
        break;
      case 'right':
        topPx = hostRect.top + (hostRect.height / 2) - (tooltipRect.height / 2);
        leftPx = hostRect.right + this.defaultOffset;
        break;
      default:
        topPx = hostRect.bottom + this.defaultOffset;
        leftPx = hostRect.left + (hostRect.width / 2) - (tooltipRect.width / 2);
    }

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (leftPx + tooltipRect.width > viewportWidth)
    {
      leftPx = viewportWidth - tooltipRect.width - 5;
    }

    if (leftPx < 0)
    {
      leftPx = 5;
    }

    if (topPx < 0)
    {
      topPx = 5;
    }

    if (topPx + tooltipRect.height > viewportHeight)
    {
      topPx = viewportHeight - tooltipRect.height - 5;
    }

    this.renderer.setStyle(this.tooltipElement, 'position', 'fixed');
    this.renderer.setStyle(this.tooltipElement, 'top', `${topPx}px`);
    this.renderer.setStyle(this.tooltipElement, 'left', `${leftPx}px`);
  }
}
