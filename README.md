# Guillermo Real Practice

Proyecto de práctica realista en Node.js + Express.

Simula una aplicación interna que recibe webhooks tipo Shopify, procesa órdenes y expone endpoints para consultar información.

## Requisitos

- Node.js
- npm

## Instalación

```bash
npm install
```

## Variables de entorno

Crear `.env` basado en `.env.example`.

```env
PORT=4000
API_KEY=dev_api_key_123
```

## Ejecutar

```bash
npm run dev
```

## Endpoints actuales


### Health check

```http
GET /
```

### Crear orden por webhook

```http
POST /webhooks/orders-create
```

### Listar órdenes

```http
GET /orders
```

### Obtener orden por ID

```http
GET /orders/:id
```

### Obtener resumen de orden por ID

```http
GET /orders/:id/summary

## Nota importante

El proyecto tiene errores y mejoras pendientes de forma intencional. La idea es practicar como si fuera un proyecto legacy recibido de un cliente.
