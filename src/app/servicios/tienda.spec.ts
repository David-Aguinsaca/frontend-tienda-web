import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Tienda } from './tienda';
import { Producto } from '../modelos/producto';

describe('Tienda', () => {
  const productoDemo: Producto = {
    id: 1,
    nombre: 'Teclado Mecánico',
    precio: 55,
    stock: 2,
    categoria: 'Periféricos',
    descripcion: 'Categoría: Periféricos',
    imagen: null,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  function crearServicio(): Tienda {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    return TestBed.inject(Tienda);
  }

  it('lee el carrito guardado en localStorage al crear el servicio', () => {
    localStorage.setItem('carrito', JSON.stringify([{ producto: productoDemo, cantidad: 2 }]));
    const service = crearServicio();

    expect(service.items()).toEqual([{ producto: productoDemo, cantidad: 2 }]);
    expect(service.cantidad()).toBe(2);
    expect(service.total()).toBe(110);
  });

  it('guarda cambios en localStorage con effect(), respeta el stock en cambiar() y limpia en vaciar()', () => {
    const service = crearServicio();

    service.agregar(productoDemo);
    TestBed.tick();
    expect(service.notificacion()).toBe('Producto Agregado Correctamente');
    expect(JSON.parse(localStorage.getItem('carrito') ?? '[]')).toHaveLength(1);

    // +1 hasta el stock (2) y no pasa del stock
    service.cambiar(1, 1);
    service.cambiar(1, 1);
    TestBed.tick();
    expect(service.items()[0].cantidad).toBe(2);
    expect(JSON.parse(localStorage.getItem('carrito') ?? '[]')[0].cantidad).toBe(2);

    // -1 y luego vaciar()
    service.cambiar(1, -1);
    TestBed.tick();
    expect(service.items()[0].cantidad).toBe(1);

    service.vaciar();
    TestBed.tick();
    expect(service.items()).toEqual([]);
    expect(JSON.parse(localStorage.getItem('carrito') ?? '[]')).toEqual([]);
  });
});
