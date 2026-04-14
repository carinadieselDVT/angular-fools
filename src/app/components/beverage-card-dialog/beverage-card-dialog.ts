import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-beverage-card-dialog',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    MatCheckboxModule,
    ReactiveFormsModule,
  ],
  templateUrl: './beverage-card-dialog.html',
  styleUrl: './beverage-card-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeverageCardDialog implements OnInit {
  readonly data = inject(MAT_DIALOG_DATA);
  private readonly formBuilder = inject(FormBuilder);

  readonly addOnsForm = this.formBuilder.group({});

  // Visually checked add ons,heehee
  visualChecked: { [key: string]: boolean } = {};

  ngOnInit() {
    // Loop over and add form controls for each add on.
    this.data.addOns.forEach((addOn: string) => {
      this.addOnsForm.addControl(addOn, this.formBuilder.control(false));
      this.visualChecked[addOn] = false;
    });
  }
  // Everytime checkbox is checked,randomise which items were visually checked. Because annoying the user is fun
  // Doesn't work as planned currently
  onAddOnChange(addOn: string, checked: boolean) {
    this.addOnsForm.get(addOn)?.setValue(checked); // Get which checkbox was physically checked
    this.visualChecked[addOn] = false; // Uncheck above checkbox visually
    const randomAddOn = this.data.addOns[Math.floor(Math.random() * this.data.addOns.length)]; // Randomly choose which checkbox was visually checked
    this.visualChecked[randomAddOn] = checked;
  }
}
