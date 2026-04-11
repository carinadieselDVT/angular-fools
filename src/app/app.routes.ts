import { Routes } from '@angular/router';
import { App } from './app';
import { PickAPrank } from './components/pick-aprank/pick-aprank';
import { WelcomeScreen } from './components/welcome-screen/welcome-screen';

export const routes: Routes = [
  { path: '', component: WelcomeScreen },
  { path: 'pick-a-prank', component: PickAPrank },
];
