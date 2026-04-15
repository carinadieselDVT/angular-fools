import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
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
  @Output() orderSubmitted = new EventEmitter<any>();

  readonly dialog = inject(MatDialog); // Service to open material dialog and access the observable

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(BeverageCardDialog, {
      width: '600px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { addOns: this.beverage.add_ons },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.orderSubmitted.emit(result);
      }
    });
  }
}
