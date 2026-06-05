import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-forecast',
  standalone: false,
  template: `
    <div class="forecast" *ngIf="forecastData?.length">
      <h3>5-Day Forecast</h3>
      <div class="forecast-grid">
        <div class="forecast-card" *ngFor="let day of forecastData">
          <div class="date">{{ day.date | date:'EEEE, MMM d' }}</div>
          <img 
            [src]="'https://openweathermap.org/img/wn/' + day.icon + '@2x.png'" 
            [alt]="day.weather"
          />
          <div class="weather-desc">{{ day.weather }}</div>
          <div class="temps">
            <span class="max">{{ day.temp_max | temperatureConvert:unit }}°{{ unit }}</span>
            <span class="min">{{ day.temp_min | temperatureConvert:unit }}°{{ unit }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .forecast {
      margin-top: 2rem;
    }
    .forecast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .forecast-card {
      background: white;
      border-radius: 12px;
      padding: 1rem;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .date {
      font-weight: bold;
      margin-bottom: 0.5rem;
    }
    .temps {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    .max {
      color: #e74c3c;
      font-weight: bold;
    }
    .min {
      color: #3498db;
    }
  `]
})
export class ForecastComponent {
  @Input() forecastData: any[] = [];
  @Input() unit: 'C' | 'F' = 'C';
}
