import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WelcomeScreen } from './components/welcome-screen/welcome-screen';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WelcomeScreen],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-fools');
}
