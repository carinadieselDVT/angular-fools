import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-spilled',
  standalone: true,
  template: `
    <div class="spilled-container">
      <h2>Oops,so sorry about that. Please refresh and try again!</h2>
      <img src="assets/images/oops.jpg" alt="Oops! Spilled" class="spilled-image" />
    </div>
  `,
  styles: [
    `
      .spilled-container {
        width: 100%;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
      }
      .spilled-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Spilled {}
