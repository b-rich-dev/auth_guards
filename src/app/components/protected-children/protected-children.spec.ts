import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProtectedChildrenComponent } from './protected-children';

describe('ProtectedChildrenComponent', () => {
  let component: ProtectedChildrenComponent;
  let fixture: ComponentFixture<ProtectedChildrenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProtectedChildrenComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProtectedChildrenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
