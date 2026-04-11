import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-prank-card',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './prank-card.html',
  styleUrl: './prank-card.css',
})
export class PrankCard {
  @Input() title: string = 'One';
}
