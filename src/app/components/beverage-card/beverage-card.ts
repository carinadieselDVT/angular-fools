import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { DodgeDirective } from '../../directives/dodge.directive';
import { BeverageCardDialog } from '../beverage-card-dialog/beverage-card-dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-beverage-card',
  imports: [MatCardModule, MatButtonModule, DodgeDirective, DodgeDirective],
  templateUrl: './beverage-card.html',
  styleUrl: './beverage-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeverageCard {
  @Input() beverage!: any;

  readonly dialog = inject(MatDialog); // Service to open material dialog

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(BeverageCardDialog, {
      width: '600px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { addOns: this.beverage.add_ons },
    });
  }
}
