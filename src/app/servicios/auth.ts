import { Injectable, inject, signal,computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_URL } from '../config';
import { Perfil, RespuestaLogin } from '../modelos/auth';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);

  // Al abrir la app, lee lo que quedó guardado (si no hay nada: null)
  readonly token = signal(localStorage.getItem('token'));
  readonly nombre = signal(localStorage.getItem('nombre'));
  readonly rol = signal(localStorage.getItem('rol'));

  readonly esAdmin = computed(() =>
  this.token() !== null && this.rol() === 'admin');

  readonly esCliente = computed(() =>
  this.token() !== null && this.rol() === 'cliente');

  login(email: string, password: string) {
    return this.http.post<RespuestaLogin>(`${APP_URL}/auth/login`, { email, password });
  }

  guardar(respuesta: RespuestaLogin) {
    localStorage.setItem('token', respuesta.token);
    localStorage.setItem('nombre', respuesta.cliente.nombre);
    localStorage.setItem('rol', respuesta.cliente.rol);
    this.token.set(respuesta.token);
    this.nombre.set(respuesta.cliente.nombre);
    this.rol.set(respuesta.cliente.rol);
  }

  salir() {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('rol');
    this.token.set(null);
    this.nombre.set(null);
    this.rol.set(null);
  }

  perfil(){
    return this.http.get<Perfil>(`${APP_URL}/auth/perfil`);
  }
}