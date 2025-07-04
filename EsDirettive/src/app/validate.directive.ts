import {Directive, Input, ElementRef, Renderer2, HostListener} from '@angular/core';

@Directive({
  selector: '[appValidate]'
})
export class ValidateDirective
{
  @Input('appValidateMinLenght') minLenght: number = 2;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('blur') onBlur()
  {
    this.validateInput();
  }

  private validateInput()
  {
    const inputValue: string = this.el.nativeElement.value;
    const isValid: boolean = inputValue.length >= this.minLenght;
    if (isValid)
    {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid green');
    }
    else
    {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid red');
      this.displayErrorMessage('il campo deve contenere almeno 2 caratteri')
    }
  }

  private displayErrorMessage(message: string)
  {
    let errorElement = this.el.nativeElement.nextSibling;

    if (errorElement && errorElement.classList && errorElement.classList.contains('error-message'))
    {
      errorElement.textContent = message;
    }
    else
    {
      errorElement = this.renderer.createElement('div');
      this.renderer.addClass(errorElement, 'error-message');
      this.renderer.setStyle(errorElement, 'color', 'red');
      this.renderer.setStyle(errorElement, 'font-size', '0.8em');
      this.renderer.setStyle(errorElement, 'margin-top', '5px');
      this.renderer.setProperty(errorElement, 'textContent', message);
      this.renderer.insertBefore(this.el.nativeElement.parentNode, errorElement, this.el.nativeElement.nextSibling);
    }
  }

  private removeErrorMessage()
  {
    const errorElement = this.el.nativeElement.nextSibling;
    if (errorElement && errorElement.classList && errorElement.classList.contains('error-message'))
    {
      this.renderer.removeChild(this.el.nativeElement.parentNode, errorElement);
    }
  }
}
