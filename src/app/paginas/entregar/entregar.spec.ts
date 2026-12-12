import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Entregar } from './entregar';

describe('Entregar', () => {
  let component: Entregar;
  let fixture: ComponentFixture<Entregar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entregar],
    }).compileComponents();

    fixture = TestBed.createComponent(Entregar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
