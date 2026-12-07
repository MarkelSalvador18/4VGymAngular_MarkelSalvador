import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActividadPopup } from './actividad-popup';

describe('ActividadPopup', () => {
  let component: ActividadPopup;
  let fixture: ComponentFixture<ActividadPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActividadPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(ActividadPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
