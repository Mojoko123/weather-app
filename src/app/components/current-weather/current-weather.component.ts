import { Component, Input, Output, EventEmitter } from '@angular/core';
import { WeatherData } from '../../models/weather-data.interface';

@Component({
  selector: 'app-current-weather',
  standalone: false,
  template: `
    <div class="current-weather" *ngIf="weatherData">
      <div class="weather-header">
        <div>
          <h2>{{ weatherData.location.name }}, {{ weatherData.location.country }}</h2>
          <p class="date">{{ currentDate | date:'fullDate' }}</p>
        </div>
        <div class="temp-toggle">
          <button [class.active]="unit === 'C'" (click)="setUnit('C')">°C</button>
          <button [class.active]="unit === 'F'" (click)="setUnit('F')">°F</button>
        </div>
      </div>
      
      <div class="weather-main">
        <img 
          [src]="'https://openweathermap.org/img/wn/' + weatherData.current.weather.icon + '@4x.png'" 
          [alt]="weatherData.current.weather.description"
        />
        <div class="temperature">
          {{ weatherData.current.temp | temperatureConvert:unit }}°{{ unit }}
        </div>
        <div class="description">{{ weatherData.current.weather.description }}</div>
        <div class="feels-like">
          Feels like: {{ weatherData.current.feels_like | temperatureConvert:unit }}°{{ unit }}
        </div>
      </div>
      
      <div class="weather-details">
        <div class="detail">
          <div class="label">💧 Humidity</div>
          <div class="value">{{ weatherData.current.humidity }}%</div>
        </div>
        <div class="detail">
          <div class="label">💨 Wind</div>
          <div class="value">{{ weatherData.current.wind_speed }} m/s</div>
        </div>
        <div class="detail">
          <div class="label">👁️ Visibility</div>
          <div class="value">{{ weatherData.current.visibility }} km</div>
        </div>
        <div class="detail">
          <div class="label">🎯 Pressure</div>
          <div class="value">{{ weatherData.current.pressure }} hPa</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .current-weather {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 20px;
      padding: 2rem;
      color: white;
    }
    .weather-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .temp-toggle button {
      background: rgba(255,255,255,0.2);
      border: none;
      color: white;
      padding: 0.5rem 1rem;
      margin: 0 0.25rem;
      border-radius: 6px;
      cursor: pointer;
    }
    .temp-toggle button.active {
      background: rgba(255,255,255,0.4);
    }
    .weather-main {
      text-align: center;
      margin-bottom: 2rem;
    }
    .temperature {
      font-size: 4rem;
      font-weight: bold;
      margin: 1rem 0;
    }
    .weather-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }
    .detail {
      background: rgba(255,255,255,0.1);
      padding: 1rem;
      border-radius: 10px;
      text-align: center;
    }
  `]
})
export class CurrentWeatherComponent {
  @Input() weatherData: WeatherData | null = null;
  @Output() unitChange = new EventEmitter<'C' | 'F'>();
  
  unit: 'C' | 'F' = 'C';
  currentDate = new Date();
  
  setUnit(unit: 'C' | 'F') {
    this.unit = unit;
    this.unitChange.emit(unit);
  }
}
