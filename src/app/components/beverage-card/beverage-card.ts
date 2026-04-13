import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { DodgeDirective } from '../../directives/dodge.directive';

@Component({
  selector: 'app-beverage-card',
  imports: [MatCardModule, MatButtonModule, DodgeDirective, DodgeDirective],
  templateUrl: './beverage-card.html',
  styleUrl: './beverage-card.css',
})
export class BeverageCard {
  @Input() title: string = '';
  @Input() imageUrl!: string;
}
