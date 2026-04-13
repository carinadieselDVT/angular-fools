import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { DodgeDirective } from '../../directives/dodge.directive';

@Component({
  selector: 'app-prank-card',
  imports: [MatCardModule, MatButtonModule, DodgeDirective, DodgeDirective],
  templateUrl: './prank-card.html',
  styleUrl: './prank-card.css',
})
export class PrankCard {
  @Input() title: string = 'One';
}
