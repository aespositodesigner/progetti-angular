import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'spitAndSum'
})
export class SpitAndSumPipe implements PipeTransform {

  transform(value: string | null | undefined): number | string
  {
    if (value === null || value == undefined || value.trim() === '' )
    {
      return 'Invalid Value';
    }

    const parts  = value.split ( ',' );
    let sum = 0;
    let hasValidNumber = false;

    for (const part of parts)
    {
      const trimmedPart = part.trim();
      const number = parseFloat(trimmedPart);
      if (!isNaN(number) && isFinite(number))
      {
        sum += number;
        hasValidNumber = true;
      }
      else
      {
        return 'Invalid Value';
      }
    }

    if(!hasValidNumber && parts.length > 0)
    {
      return 'Invalid Value';
    }
    return sum;
  }
}
