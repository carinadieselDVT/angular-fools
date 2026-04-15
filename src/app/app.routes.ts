import { Routes } from '@angular/router';
import { App } from './app';
import { PickABeverage } from './components/pick-a-beverage/pick-a-beverage';
import { WelcomeScreen } from './components/welcome-screen/welcome-screen';

export const routes: Routes = [
  { path: '', component: WelcomeScreen },
  { path: 'pick-a-beverage', component: PickABeverage },
];
