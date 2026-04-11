import { Routes } from '@angular/router';
import { App } from './app';
import { PickAPrank } from './pick-aprank/pick-aprank';
import { WelcomeScreen } from './welcome-screen/welcome-screen';

export const routes: Routes = [
  { path: '', component: WelcomeScreen },
  { path: 'pick-a-prank', component: PickAPrank },
];
