import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitoresList } from './monitores-list';

describe('MonitoresList', () => {
  let component: MonitoresList;
  let fixture: ComponentFixture<MonitoresList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitoresList],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitoresList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
