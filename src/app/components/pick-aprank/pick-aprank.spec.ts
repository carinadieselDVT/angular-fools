import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickAPrank } from './pick-aprank';

describe('PickAPrank', () => {
  let component: PickAPrank;
  let fixture: ComponentFixture<PickAPrank>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PickAPrank],
    }).compileComponents();

    fixture = TestBed.createComponent(PickAPrank);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
