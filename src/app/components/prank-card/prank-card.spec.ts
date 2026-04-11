import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrankCard } from './prank-card';

describe('PrankCard', () => {
  let component: PrankCard;
  let fixture: ComponentFixture<PrankCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrankCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PrankCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
