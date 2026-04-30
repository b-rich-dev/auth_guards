import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Redirected } from './redirected';

describe('Redirected', () => {
  let component: Redirected;
  let fixture: ComponentFixture<Redirected>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Redirected],
    }).compileComponents();

    fixture = TestBed.createComponent(Redirected);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
