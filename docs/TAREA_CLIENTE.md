# Tarea simulada del cliente

Hola Raúl,

Te comparto este repo de práctica. Necesito que lo revises como si fuera una app interna real.

## Objetivo general

Tenemos una app Node.js/Express que recibe órdenes por webhook y guarda datos en memoria. Necesitamos mejorarla sin romper el flujo actual.

## Tareas

### Tarea 1 — Bug fix
El endpoint `POST /webhooks/orders-create` falla cuando `line_items` no viene en el payload.

Necesito que:
- No se rompa.
- Use `items_count: 0` si no viene `line_items`.
- Mantenga el flujo existente.

### Tarea 2 — Nueva funcionalidad
Agregar endpoint:

```http
GET /orders/:id/summary
```

Debe devolver un resumen de la orden:

```json
{
  "success": true,
  "message": "Order summary retrieved successfully",
  "data": {
    "shopify_id": 5001,
    "order_name": "#5001",
    "customer_name": "Ana Torres",
    "total_price": "75.00",
    "currency": "USD",
    "items_count": 2,
    "received_at": "..."
  }
}
```

Si no existe la orden, devolver `404`.

### Tarea 3 — Documentación mínima
Actualizar `README.md` agregando el nuevo endpoint.

## Forma de trabajo esperada

- Crear una rama nueva.
- Hacer cambios pequeños.
- Probar con PowerShell o Postman.
- Hacer commit claro.
- Escribir resumen tipo Pull Request.

## Commit sugerido

```bash
git commit -m "feature: add order summary endpoint"
```
