import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ripeti'
})
export class RipetiPipe implements PipeTransform {

  transform(value: string | null | undefined, times: number | null | undefined): string
  {
    if (value === null || value === undefined || value.trim() === '')
    {
      return '';
    }
    if (times === null || times === undefined || isNaN(times) || times < 0)
    {
    return '';
    }
    const numTimes = Math.floor(times);
    if (numTimes === 0) {
      return '';
    }

    const repeated: string = (value.trim() + ' ').repeat(numTimes).trim();

    return repeated;
  }
}
