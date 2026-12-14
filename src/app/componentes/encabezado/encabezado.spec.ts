import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Encabezado } from './encabezado';
import { Auth } from '../../servicios/auth';

describe('Encabezado', () => {
  let component: Encabezado;
  let fixture: ComponentFixture<Encabezado>;
  let auth: Auth;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Encabezado],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    auth = TestBed.inject(Auth);
    fixture = TestBed.createComponent(Encabezado);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el menú de administración inmediatamente al iniciar sesión como admin sin recargar', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('details.nav-group')).toBeNull();

    auth.guardar({
      token: 'jwt-admin-token',
      cliente: {
        id: 1,
        nombre: 'Administrador',
        rol: 'admin',
        correo: 'admin@tienda.local',
      },
    });
    fixture.detectChanges();

    const adminGroup = el.querySelector('details.nav-group');
    expect(adminGroup).not.toBeNull();
    expect(adminGroup?.textContent).toContain('Administración');
    expect(el.querySelector('a[href="/adminproductos"]')).not.toBeNull();
    expect(el.querySelector('a[href="/adminpedidos"]')).not.toBeNull();
    expect(el.querySelector('a[href="/entregar"]')).not.toBeNull();
  });
});
