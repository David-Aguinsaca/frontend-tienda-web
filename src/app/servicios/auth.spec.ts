import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Auth } from './auth';
import { RespuestaLogin } from '../modelos/auth';

describe('Auth', () => {
  let service: Auth;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Auth);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('guardar() debe mantener el rol y no sobrescribirlo con el correo', () => {
    const respuesta: RespuestaLogin = {
      token: 'jwt-admin-token',
      cliente: {
        id: 1,
        nombre: 'Administrador',
        rol: 'admin',
        correo: 'admin@tienda.local',
      },
    };

    service.guardar(respuesta);

    expect(localStorage.getItem('token')).toBe('jwt-admin-token');
    expect(localStorage.getItem('nombre')).toBe('Administrador');
    expect(localStorage.getItem('rol')).toBe('admin');
    expect(service.token()).toBe('jwt-admin-token');
    expect(service.nombre()).toBe('Administrador');
    expect(service.rol()).toBe('admin');
    expect(service.esAdmin()).toBe(true);
  });
});
