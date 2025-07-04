import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'iniziali'
})
export class InizialiPipe implements PipeTransform {

  transform(value: string | null | undefined): string
  {
    if (value === null || value === undefined || value.trim() === '')
    {
      return '';
    }

    const parole = value.trim().split(/\s+/);

    const iniziali = parole
      .filter(parola => parola.length > 0)
      .map(parola => parola[0].toUpperCase());

    return iniziali.join('.');
  }
}
