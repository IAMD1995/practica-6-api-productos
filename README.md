# Práctica 6 - API REST de productos

API REST de productos hecha con Node.js y Express, con los datos en un arreglo en memoria.

## Cómo ejecutar

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta              | Estado        |
|--------|-------------------|---------------|
| GET    | /productos        | Implementado  |
| GET    | /productos/:id    | Implementado  |
| POST   | /productos        | Implementado  |
| PUT    | /productos/:id    | Implementado  |
| DELETE | /productos/:id    | Implementado  |

## Códigos de estado

- `201` al crear un producto.
- `200` al actualizar o eliminar un producto existente.
- `400` si falta `nombre`, `descripcion` o `precio`, o si el precio no es un número mayor que cero.
- `404` si el producto no existe.

## Pruebas en Postman

Importa el archivo `postman/Practica-6.postman_collection.json` en Postman y ejecuta las peticiones en orden (la colección guarda el id del producto creado para usarlo en el PUT y el DELETE).

| # | Método | Caso de prueba                                          | Código esperado |
|---|--------|---------------------------------------------------------|-----------------|
| 1 | POST   | Crear un producto con todos los datos                   | 201             |
| 2 | POST   | Crear un producto sin precio                            | 400             |
| 3 | PUT    | Actualizar un producto existente                        | 200             |
| 4 | PUT    | Actualizar un producto que no existe                    | 404             |
| 5 | DELETE | Eliminar un producto existente                          | 200             |
| 6 | DELETE | Eliminar un producto que no existe                      | 404             |
| 7 | GET    | Listar los productos al final                           | 200             |

Cada petición de la colección incluye un script de prueba que verifica el código de estado (y en el POST que el producto traiga un `id`).

## Nota

Como los datos están en un arreglo en memoria, se pierden cada vez que se reinicia el servidor.
