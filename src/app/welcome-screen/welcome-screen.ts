import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatFormField, MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-welcome-screen',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './welcome-screen.html',
  styleUrl: './welcome-screen.css',
})
export class WelcomeScreen {
  nameForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.nameForm = this.fb.group({
      name: [''],
    });
  }

  onSubmit() {
    if (this.nameForm.valid) {
      const name = this.nameForm.value.name;

      console.log('Name entered:', name);

      // Reset form because we won't be storing the name 🤫
      this.nameForm.reset();

      // TODO: Next up,move to next screen
    }
  }
}
