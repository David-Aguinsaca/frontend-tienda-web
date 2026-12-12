import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Auth } from '../../servicios/auth';
import { Pedidos } from '../../servicios/pedidos';
import { ItemCarrito, Tienda } from '../../servicios/tienda';
import { Carrito } from './carrito';

describe('Carrito', () => {
  let fixture: ComponentFixture<Carrito>;
  const items = signal<ItemCarrito[]>([]);
  const tienda = {
    items,
    cantidad: signal(2),
    total: signal(40),
    cambiar: vi.fn(),
    quitar: vi.fn(),
  };

  beforeEach(async () => {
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
        { provide: Auth, useValue: { token: signal(null) } },
        { provide: Pedidos, useValue: {} },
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
});
