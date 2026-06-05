import { Component, OnInit } from '@angular/core';
import { WeatherService } from './services/weather.service';
import { WeatherData } from './models/weather-data.interface';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <div class="app-container">
      <header>
        <h1>🌤️ Weather App</h1>
      </header>
      
      <app-search-bar 
        (citySearch)="searchCity($event)"
        (locationRequest)="getCurrentLocationWeather()">
      </app-search-bar>
      
      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading weather data...</p>
      </div>
      
      <div *ngIf="error" class="error">
        ⚠️ {{ error }}
        <button (click)="getCurrentLocationWeather()" class="retry-btn">Try Again</button>
      </div>
      
      <div *ngIf="weatherData && !loading">
        <app-current-weather 
          [weatherData]="weatherData"
          (unitChange)="onUnitChange($event)">
        </app-current-weather>
        
        <app-forecast 
          [forecastData]="weatherData.forecast"
          [unit]="unit">
        </app-forecast>
      </div>
    </div>
  `,
  styles: [`
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      min-height: 100vh;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    }
    header {
      text-align: center;
      margin-bottom: 2rem;
    }
    h1 {
      margin: 0;
      font-size: 2.5rem;
      color: #2c3e50;
    }
    .loading {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 16px;
    }
    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #4a90e2;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .error {
      background: #fee;
      color: #c33;
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
    }
    .retry-btn {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background: #4a90e2;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      margin-left: 1rem;
    }
  `]
})
export class AppComponent implements OnInit {
  weatherData: WeatherData | null = null;
  loading = false;
  error = '';
  unit: 'C' | 'F' = 'C';
  
  constructor(private weatherService: WeatherService) {}
  
  ngOnInit() {
    this.getCurrentLocationWeather();
  }
  
  searchCity(city: string) {
    this.loading = true;
    this.error = '';
    this.weatherData = null;
    
    this.weatherService.getWeatherByCity(city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'City not found. Please check the city name and try again.';
        this.loading = false;
      }
    });
  }
  
  getCurrentLocationWeather() {
    if (!navigator.geolocation) {
      this.error = 'Geolocation is not supported by your browser';
      return;
    }
    
    this.loading = true;
    this.error = '';
    this.weatherData = null;
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.weatherService.getWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude
        ).subscribe({
          next: (data) => {
            this.weatherData = data;
            this.loading = false;
          },
          error: (err) => {
            this.error = 'Unable to get weather for your location.';
            this.loading = false;
          }
        });
      },
      (error) => {
        this.error = 'Location access denied. Please search for a city manually.';
        this.loading = false;
      }
    );
  }
  
  onUnitChange(unit: 'C' | 'F') {
    this.unit = unit;
  }
}
