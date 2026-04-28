import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EasiTestComponent } from './easi-test.component';

describe('EasiTestComponent', () => {
  let component: EasiTestComponent;
  let fixture: ComponentFixture<EasiTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EasiTestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EasiTestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
