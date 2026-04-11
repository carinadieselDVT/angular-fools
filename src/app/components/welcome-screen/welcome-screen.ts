import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome-screen',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './welcome-screen.html',
  styleUrl: './welcome-screen.css',
})
export class WelcomeScreen {
  nameForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.nameForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.nameForm.valid) {
      const name = this.nameForm.value.name;

      console.log('Name entered:', name);

      // Reset form because we won't be storing the name 🤫
      this.nameForm.reset();

      this.router.navigate(['/pick-a-prank']);
    }
  }
}
