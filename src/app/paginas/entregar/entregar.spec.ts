import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { Entregar } from './entregar';

describe('Entregar', () => {
  let component: Entregar;
  let fixture: ComponentFixture<Entregar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entregar],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Entregar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
