import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorPopup } from './monitor-popup';

describe('MonitorPopup', () => {
  let component: MonitorPopup;
  let fixture: ComponentFixture<MonitorPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
