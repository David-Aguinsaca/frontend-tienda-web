import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItemCarrito, Tienda } from '../../servicios/tienda';
import { Pagos } from './pagos';

describe('Pagos', () => {
  let fixture: ComponentFixture<Pagos>;
  const items = signal<ItemCarrito[]>([]);
  const tienda = { items, total: signal(40) };

  beforeEach(async () => {
    items.set([{
      producto: {
        id: 1,
        nombre: 'Producto de prueba',
        precio: 20,
        stock: 3,
        categoria: 'Accesorios',
        descripcion: '',
        imagen: null,
      },
      cantidad: 2,
    }]);

    await TestBed.configureTestingModule({
      imports: [Pagos],
      providers: [provideRouter([]), { provide: Tienda, useValue: tienda }],
    }).compileComponents();

    fixture = TestBed.createComponent(Pagos);
    fixture.detectChanges();
  });

  it('simula el método elegido sin modificar el carrito', () => {
    const element: HTMLElement = fixture.nativeElement;
    const transferencia = element.querySelectorAll<HTMLInputElement>('input[name="metodo"]')[1];
    transferencia.checked = true;
    transferencia.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    element.querySelector<HTMLButtonElement>('button')?.click();
    fixture.detectChanges();

    expect(element.textContent).toContain('Simulación completada');
    expect(element.textContent).toContain('$40.00');
    expect(element.textContent).toContain('transferencia');
    expect(element.textContent).toContain('No se realizó ningún cobro');
    expect(items()).toHaveLength(1);
    expect(items()[0].cantidad).toBe(2);
  });

  it('indica que se necesitan productos cuando el carrito está vacío', () => {
    items.set([]);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Tu carrito está vacío');
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('a[href="/catalogo"]')).not.toBeNull();
  });
});
