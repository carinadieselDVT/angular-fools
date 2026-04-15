import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
  MAT_DIALOG_DATA,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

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
  private readonly dialogRef = inject(MatDialogRef);
  addOns = signal<Record<string, boolean>>({});
  visualChecked = signal<Record<string, string>>({});

  ngOnInit() {
    const real: Record<string, boolean> = {};
    const visual: Record<string, string> = {};

    this.data.addOns.forEach((addOn: string) => {
      // Values should initially be false,can change on next iteration
      real[addOn] = false;
      visual[addOn] = addOn;
    });

    this.addOns.set(real);
    this.visualChecked.set(visual);
  }
  onAddOnChange(addOn: string, checked: boolean) {
    // Storing real value
    this.addOns.update((state) => ({
      ...state,
      [addOn]: checked,
    }));

    // Prank logic
    const all = Object.keys(this.addOns());

    const randomTarget = all[Math.floor(Math.random() * all.length)];

    this.visualChecked.update((check) => ({
      ...check,
      [addOn]: randomTarget,
    }));
  }
  isVisuallyChecked(addOn: string): boolean {
    const visual = this.visualChecked();
    const real = this.addOns();
    // Is there  any real selected item that is currently pretending to belong to this checkbox
    return Object.keys(visual).some((key) => visual[key] === addOn && real[key]);
  }

  hasSelection = computed(() => {
    // Has any checkbox returned true
    return Object.values(this.addOns()).some((value) => value);
  });

  onSubmit(): void {
    // Close and send data.
    this.dialogRef.close(this.addOns());
  }
}
