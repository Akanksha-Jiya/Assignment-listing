import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardiologyWebinarsComponent } from './cardiology-webinars.component';

describe('CardiologyWebinarsComponent', () => {
  let component: CardiologyWebinarsComponent;
  let fixture: ComponentFixture<CardiologyWebinarsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardiologyWebinarsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardiologyWebinarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
