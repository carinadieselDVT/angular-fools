import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NameServices {
  private names: string[] = [
    'Ava',
    'Noah',
    'Liam',
    'Zara',
    'Thando',
    'Aiden',
    'Mia',
    'Jayden',
    'Zanele',
    'Ethan',
    'Mia',
    'Luca',
    'Ayanda',
    'Sofia',
    'James',
    'Tumelo',
    'Thabo',
  ];

  private selectedName: string | null = null;

  pickRandomName(): string {
    const random = this.names[Math.floor(Math.random() * this.names.length)];

    this.selectedName = random;
    return random;
  }

  getRandomName(): string | null {
    return this.selectedName;
  }

  clearName(): void {
    this.selectedName = null;
  }
}
