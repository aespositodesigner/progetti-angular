import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'convert'
})
export class ConvertPipe implements PipeTransform
{

  transform(value: string | null | undefined): string
  {
    if (value === null || value === undefined || value.trim() === '')
    {
      return 'Invalid Input';
    }

    const inputPulito = value.trim().toUpperCase();
    const match = inputPulito.match(/^(\d+(\.\d+)?)\s*(KB|MB|GB)$/);

    if (!match)
    {
      return 'Formato non valido';
    }

    const numericValue = parseFloat(match[1]);
    const unit = match[3];

    let valueInMB: number;
    switch (unit)
    {
      case 'KB':
        valueInMB = numericValue / 1024;
        break;
      case 'MB':
        valueInMB = numericValue;
        break;
      case 'GB':
        valueInMB = numericValue * 1024;
        break;
      default:
        return 'Unsupported Unit';
    }

    if (valueInMB >= 1024)
    {
      const valueInGB = valueInMB / 1024;
      return `${valueInGB.toFixed(2)}GB`;
    }
    else
    {
      return `${valueInMB.toFixed(2)}MB`;
    }
  }
}
