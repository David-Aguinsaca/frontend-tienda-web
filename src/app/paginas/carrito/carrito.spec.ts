import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
import { ItemCarrito, Tienda } from '../../servicios/tienda';
import { Carrito } from './carrito';

describe('Carrito', () => {
  let fixture: ComponentFixture<Carrito>;
  const items = signal<ItemCarrito[]>([]);
  const token = signal<string | null>(null);
  const tienda = {
    items,
    cantidad: signal(2),
    total: signal(40),
    cambiar: vi.fn(),
    quitar: vi.fn(),
    vaciar: vi.fn(),
  };
  const pedidos = {
    crear: vi.fn(),
  };

  beforeEach(async () => {
    token.set(null);
    tienda.vaciar.mockReset();
    pedidos.crear.mockReset();
    items.set([{
      producto: {
        id: 1,
        nombre: 'Producto de prueba',
        precio: 20,
        stock: 3,
        categoria: 'Accesorios',
        descripcion: '',
        imagen: 'https://example.com/producto.jpg',
      },
      cantidad: 2,
    }]);

    await TestBed.configureTestingModule({
      imports: [Carrito],
      providers: [
        provideRouter([]),
        { provide: Tienda, useValue: tienda },
        { provide: Auth, useValue: { token } },
        { provide: Pedidos, useValue: pedidos },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Carrito);
    fixture.detectChanges();
  });

  it('muestra la imagen y el subtotal del producto', () => {
    const element: HTMLElement = fixture.nativeElement;
    const imagen = element.querySelector<HTMLImageElement>('.imagen img');

    expect(imagen?.getAttribute('src')).toBe('https://example.com/producto.jpg');
    expect(imagen?.alt).toBe('Producto de prueba');
    expect(element.querySelector('.subtotal')?.textContent).toContain('$40.00');
  });

  it('muestra una alternativa si la imagen falla o no existe', () => {
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector('img')?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(element.querySelector('.imagen img')).toBeNull();
    expect(element.querySelector('.sin-imagen')?.textContent).toContain('Sin imagen');

    items.update(lista => lista.map(item => ({
      ...item,
      producto: { ...item.producto, imagen: null },
    })));
    fixture.detectChanges();

    expect(element.querySelector('.imagen img')).toBeNull();
    expect(element.querySelector('.sin-imagen')?.textContent).toContain('Sin imagen');
  });

  it('muestra enlace a login sin sesión y botón Confirmar pedido con sesión', () => {
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('a[href="/login"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Confirmar pedido');

    token.set('jwt-token');
    fixture.detectChanges();

    expect(element.querySelector('a[href="/login"]')).toBeNull();
    expect(element.textContent).toContain('Confirmar pedido');
  });

  it('al confirmar envía producto_id y cantidad, vacía el carrito y navega a /pedido/:id', () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    pedidos.crear.mockReturnValue(of({ id: 42, fecha: '2026-12-13', estado: 'pendiente', total: '40.00' }));

    token.set('jwt-token');
    fixture.detectChanges();

    const btn = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find(b => b.textContent?.includes('Confirmar pedido')) as HTMLButtonElement;
    btn.click();

    expect(pedidos.crear).toHaveBeenCalledWith([{ producto_id: 1, cantidad: 2 }]);
    expect(tienda.vaciar).toHaveBeenCalled();
    expect(navSpy).toHaveBeenCalledWith(['/pedido', 42]);
  });

  it('si confirmar falla, muestra el mensaje de error de la API', () => {
    pedidos.crear.mockReturnValue(throwError(() => new HttpErrorResponse({
      status: 409,
      error: { error: 'Stock insuficiente' },
    })));

    token.set('jwt-token');
    fixture.detectChanges();

    const btn = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find(b => b.textContent?.includes('Confirmar pedido')) as HTMLButtonElement;
    btn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.error')?.textContent).toContain('Stock insuficiente');
  });
});
