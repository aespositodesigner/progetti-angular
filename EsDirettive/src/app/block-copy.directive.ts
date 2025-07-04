import {Directive, HostListener} from '@angular/core';

@Directive({
  selector: '[appBlockCopy]'
})
export class BlockCopyDirective
{
  constructor() { }

  @HostListener('copy', ['$event'])
  onCopy(event: ClipboardEvent)
  {
    event.preventDefault();
    alert('Non è possibile copiare il testo selezionato');
  }

  @HostListener('cut', ['$event'])
  onCut(event: ClipboardEvent)
  {
    event.preventDefault();
    alert('Non è possibile tagliare il testo selezionato')
  }
}
