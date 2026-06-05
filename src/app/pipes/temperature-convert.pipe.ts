import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'temperatureConvert', standalone: false })
export class TemperatureConvertPipe implements PipeTransform {
  transform(value: number, unit: 'C' | 'F' = 'C'): number | string {
    if (value === undefined || value === null) return '—';
    if (unit === 'F') {
      return Math.round((value * 9/5) + 32);
    }
    return Math.round(value);
  }
}
