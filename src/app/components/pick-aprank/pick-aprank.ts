import { Component } from '@angular/core';
import mockNames from './mockData.json';

@Component({
  selector: 'app-pick-aprank',
  imports: [],
  templateUrl: './pick-aprank.html',
  styleUrl: './pick-aprank.css',
})
export class PickAPrank {
  names = mockNames;
}
