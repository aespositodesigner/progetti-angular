import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customJoin'
})
export class CustomJoinPipe implements PipeTransform
{
  transform(value: any[] | null | undefined): string
  {
    if (value === null || value === undefined || !Array.isArray(value))
    {
      return '';
    }

    return value.join(', ');
  }
}
