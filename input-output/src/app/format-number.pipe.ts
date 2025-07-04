import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatNumber'
})
export class FormatNumberPipe implements PipeTransform
{
  transform(value: number | null | undefined): string
  {
    if (value === null || value === undefined || isNaN(value))
    {
      return '';
    }

    const numString = String(value);

    const parts = numString.split('.');
    let integerPart = parts[0];
    const decimalPart = parts.length > 1 ? '.' + parts[1] : '';

    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '_');

    return integerPart + decimalPart;
  }
}
