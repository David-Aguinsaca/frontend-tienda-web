import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Pedidos } from './pedidos';
import { APP_URL } from '../config';

describe('Pedidos', () => {
  let service: Pedidos;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Pedidos);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('crear() envía POST /pedidos con los items', () => {
    const items = [{ producto_id: 1, cantidad: 2 }];
    let resultado: unknown;

    service.crear(items).subscribe(res => (resultado = res));

    const req = httpTesting.expectOne(`${APP_URL}/pedidos`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ items });
    req.flush({ id: 10, fecha: '2026-12-13', estado: 'pendiente', total: '37.00', detalle: [] });
    expect(resultado).toEqual({
      id: 10,
      fecha: '2026-12-13',
      estado: 'pendiente',
      total: '37.00',
      detalle: [],
    });
  });

  it('obtener() envía GET /pedidos/:id', () => {
    service.obtener(10).subscribe();

    const req = httpTesting.expectOne(`${APP_URL}/pedidos/10`);
    expect(req.request.method).toBe('GET');
    req.flush({ id: 10, fecha: '2026-12-13', estado: 'pendiente', total: '37.00', detalle: [] });
  });

  it('qr() envía GET /pedidos/:id/qr', () => {
    service.qr(10).subscribe();

    const req = httpTesting.expectOne(`${APP_URL}/pedidos/10/qr`);
    expect(req.request.method).toBe('GET');
    req.flush({
      pedido_id: 10,
      estado: 'pendiente',
      contenido: `${APP_URL}/pedidos/verificar/uuid`,
      qr: 'data:image/png;base64,abc',
    });
  });
});
