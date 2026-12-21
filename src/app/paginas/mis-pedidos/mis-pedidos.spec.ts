import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { MisPedidos } from './mis-pedidos';
import { APP_URL } from '../../config';

describe('MisPedidos', () => {
  let component: MisPedidos;
  let fixture: ComponentFixture<MisPedidos>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisPedidos],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MisPedidos);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and query /pedidos filtered by cliente_id', () => {
    const reqPerfil = httpMock.expectOne(`${APP_URL}/auth/perfil`);
    reqPerfil.flush({
      id: 7,
      nombre: 'Cliente Demo',
      email: 'cliente@tienda.local',
      rol: 'cliente',
      creado_en: '2026-12-20T00:00:00Z',
    });

    const reqPedidos = httpMock.expectOne(`${APP_URL}/pedidos?cliente_id=7`);
    reqPedidos.flush([
      { id: 12, fecha: '2026-12-20T12:00:00Z', estado: 'pagado', total: 189 },
    ]);

    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(component.clienteId()).toBe(7);
    expect(component.pedidos().length).toBe(1);
  });
});
