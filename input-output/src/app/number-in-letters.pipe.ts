import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberInLetters'
})
export class NumberInLettersPipe implements PipeTransform
{

  private units = [
    'zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove'
  ];

  private teens = [
    'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici',
    'diciassette', 'diciotto', 'diciannove'
  ];

  private tens = [
    '', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'
  ];

  private convertUnderHundred(n: number): string
  {
    if (n < 10)
    {
      return this.units[n];
    }
    if (n >= 10 && n < 20)
    {
      return this.teens[n - 10];
    }
    const decade = Math.floor(n / 10);
    const unit = n % 10;

    let result = this.tens[decade];
    if (unit > 0)
    {
      if (unit === 1 || unit === 8)
      {
        if (result.endsWith('i') || result.endsWith('a') || result.endsWith('o') || result.endsWith('e'))
        {
          result = result.slice(0, -1);
        }
      }
      result += this.units[unit];
    }
    return result;
  }

  transform(value: number | null | undefined): string
  {
    if (value === null || value === undefined || typeof value! !== 'number' || isNaN(value) || value < 0 || value > 9999)
    {
      return 'Invalid value';
    }

    if (value === 0)
    {
      return this.units[0];
    }

    let result = '';
    let num = value;

    if (num >= 1000)
    {
      const thousands = Math.floor(num / 1000);
      if (thousands === 1)
      {
        result += 'mille';
      }
      else
      {
        result += this.units[thousands] + 'mila';
      }
      num %= 1000;
      if (num > 0)
      {
        result += ' ';
      }
    }

    if (num >= 100)
    {
      const hundreds = Math.floor(num / 100);
      if (hundreds === 1)
      {
        result += 'cento';
      }
      else
      {
        result += this.units[hundreds] + 'cento';
      }
      num %= 100;
    }

    if (num > 0)
    {
      result += this.convertUnderHundred(num);
    }

    return result.trim();
  }
}
