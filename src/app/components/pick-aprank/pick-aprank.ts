import { Component } from '@angular/core';
import { NameService } from '../../services/name-services';
import { Router } from '@angular/router';
import { PrankCard } from '../prank-card/prank-card';

@Component({
  selector: 'app-pick-aprank',
  imports: [PrankCard],
  templateUrl: './pick-aprank.html',
  styleUrl: './pick-aprank.css',
})
export class PickAPrank {
  randomName: string | null = null;

  constructor(
    private nameService: NameService,
    private router: Router,
  ) {
    this.randomName = this.nameService.getRandomName();
    // Return to welcome screen if no user name. Prevents user from attempting to refresh page
    if (!this.randomName) {
      this.router.navigate(['/']);
    }
  }
}
