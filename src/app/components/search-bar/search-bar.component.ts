import { Component, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-bar',
  standalone: false,
  template: `
    <div class="search-container">
      <input
        [formControl]="searchControl"
        type="text"
        placeholder="Search for a city..."
        class="search-input"
      />
      <button (click)="getCurrentLocation()" class="location-btn">
        📍 Current Location
      </button>
    </div>
  `,
  styles: [`
    .search-container {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    .search-input {
      flex: 1;
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
    }
    .location-btn {
      padding: 0.75rem 1.5rem;
      background: #4a90e2;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
  `]
})
export class SearchBarComponent {
  @Output() citySearch = new EventEmitter<string>();
  @Output() locationRequest = new EventEmitter<void>();
  
  searchControl = new FormControl('');
  
  constructor() {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(city => {
      if (city && city.trim()) {
        this.citySearch.emit(city.trim());
      }
    });
  }
  
  getCurrentLocation() {
    this.locationRequest.emit();
  }
}
