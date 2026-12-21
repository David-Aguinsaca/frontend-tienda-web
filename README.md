# Moto Essentials — Frontend (`TiendaWeb`)

Aplicación web desarrollada con **Angular 22** y **Vitest** para la tienda de artículos de moto **Moto Essentials**.

## Características principales

- **Landing page minimalista** (`/`) en tonos claros con acceso directo al catálogo y líneas principales (`Cascos`, `Chaquetas`, `Guantes`).
- **Catálogo y detalle de productos** (`/catalogo`, `/producto/:id`) con búsqueda, filtrado por categoría y notificación visual al agregar productos al carrito.
- **Carrito y pasarela de pagos simulada** (`/carrito`, `/pagos`) con vista previa de tarjeta y transferencia bancaria.
- **Módulo de cliente** (`/micuenta`, `/mis-pedidos`, `/pedido/:id`) protegido por sesión/rol `cliente`, con historial filtrado por `cliente_id` y comprobante QR.
- **Panel de administración ERP** (`/adminproductos`, `/adminpedidos`, `/entregar`) con sidenav lateral reutilizable (`ErpSidenav`) para inventario, pedidos y entregas QR.
- **Cierre de sesión seguro** mediante modal de confirmación en el encabezado.

## Desarrollo local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Verificar la URL del backend en `src/app/config.ts` (`APP_URL`, por defecto `http://localhost:3000`).
3. Iniciar el servidor de desarrollo:
   ```bash
   npm start
   ```
   Disponible en `http://localhost:4200/`.

## Compilación y pruebas

- Compilación de desarrollo:
  ```bash
  npx ng build --configuration development
  ```
- Compilación de producción:
  ```bash
  npm run build
  ```
- Pruebas unitarias con Vitest:
  ```bash
  npm test
  ```

## Despliegue en GitHub Pages

El repositorio incluye el workflow `.github/workflows/deploy-pages.yml` que compila la aplicación en producción, genera `404.html` para rutas SPA y publica automáticamente `dist/tienda-web/browser` al hacer `push` en `main` o `master` (requiere configurar **Settings → Pages → Source: GitHub Actions** y actualizar `APP_URL` en `src/app/config.ts` con la URL HTTPS del backend desplegado).
