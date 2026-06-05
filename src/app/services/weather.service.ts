import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { WeatherData } from '../models/weather-data.interface';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = '457f0f571774b8a37ddaac7ef9166997';
  private baseUrl = 'https://api.openweathermap.org/data/2.5';
  
  constructor(private http: HttpClient) {}

  getWeatherByCity(city: string): Observable<WeatherData> {
    const params = new HttpParams()
      .set('q', city)
      .set('appid', this.apiKey)
      .set('units', 'metric');
    
    const current$ = this.http.get(`${this.baseUrl}/weather`, { params });
    const forecast$ = this.http.get(`${this.baseUrl}/forecast`, { params });
    
    return forkJoin([current$, forecast$]).pipe(
      map(([current, forecast]: [any, any]) => this.transformWeatherData(current, forecast))
    );
  }

  getWeatherByCoords(lat: number, lon: number): Observable<WeatherData> {
    const params = new HttpParams()
      .set('lat', lat)
      .set('lon', lon)
      .set('appid', this.apiKey)
      .set('units', 'metric');
    
    const current$ = this.http.get(`${this.baseUrl}/weather`, { params });
    const forecast$ = this.http.get(`${this.baseUrl}/forecast`, { params });
    
    return forkJoin([current$, forecast$]).pipe(
      map(([current, forecast]: [any, any]) => this.transformWeatherData(current, forecast))
    );
  }

  private transformWeatherData(current: any, forecast: any): WeatherData {
    const dailyForecasts = forecast.list.filter((item: any) => 
      item.dt_txt.includes('12:00:00')
    ).slice(0, 5).map((item: any) => ({
      date: item.dt_txt,
      temp_min: item.main.temp_min,
      temp_max: item.main.temp_max,
      weather: item.weather[0].main,
      icon: item.weather[0].icon
    }));

    return {
      location: {
        name: current.name,
        country: current.sys.country,
        lat: current.coord.lat,
        lon: current.coord.lon
      },
      current: {
        temp: current.main.temp,
        feels_like: current.main.feels_like,
        humidity: current.main.humidity,
        pressure: current.main.pressure,
        wind_speed: current.wind.speed,
        wind_deg: current.wind.deg,
        visibility: current.visibility / 1000,
        weather: {
          main: current.weather[0].main,
          description: current.weather[0].description,
          icon: current.weather[0].icon
        }
      },
      forecast: dailyForecasts
    };
  }
}
