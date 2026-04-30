import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicFeaturesComponent } from './public-features';

describe('PublicFeaturesComponent', () => {
  let component: PublicFeaturesComponent;
  let fixture: ComponentFixture<PublicFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicFeaturesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PublicFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
