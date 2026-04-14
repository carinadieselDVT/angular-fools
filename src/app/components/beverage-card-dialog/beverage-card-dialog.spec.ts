import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeverageCardDialog } from './beverage-card-dialog';

describe('BeverageCardDialog', () => {
  let component: BeverageCardDialog;
  let fixture: ComponentFixture<BeverageCardDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeverageCardDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(BeverageCardDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
