import { Injectable } from '@angular/core';
import beverages from '../coffeeData.json';

@Injectable({
  providedIn: 'root',
})
export class BeverageService {
  beverageData = beverages;

  getBeverages() {
    return this.beverageData.warm_beverages;
  }
}
