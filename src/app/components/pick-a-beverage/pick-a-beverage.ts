import { Component } from '@angular/core';
import { NameService } from '../../services/name-services';
import { Router } from '@angular/router';
import { BeverageCard } from '../beverage-card/beverage-card';
import { BeverageService } from '../../services/beverage-service';
import { MatSpinner } from '@angular/material/progress-spinner';

@Component({
  standalone: true,
  selector: 'app-pick-a-beverage',
  imports: [BeverageCard, MatSpinner],
  templateUrl: './pick-a-beverage.html',
  styleUrls: ['./pick-a-beverage.css'],
})
export class PickABeverage {
  randomName: string | null = null;
  beverages: any;

  constructor(
    private nameService: NameService,
    private router: Router,
    private beverageService: BeverageService,
  ) {}

  ngOnInit() {
    this.randomName = this.nameService.getRandomName();
    // Return to welcome screen if no user name. Prevents user from attempting to refresh page
    if (!this.randomName) {
      this.router.navigate(['/']);
      return;
    }

    this.beverages = this.beverageService.getBeverages();
  }
}
