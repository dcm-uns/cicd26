# Microservicio Express

Requiere Node.js 18 o posterior.

```sh
npm install
npm start
```

El servicio escucha en el puerto 3000:

- `GET /`: devuelve `{"message":"hola mundo","datetime":"..."}`. La fecha está en formato ISO 8601 UTC.
- `GET /health`: devuelve `{"status":"ok"}`.

Para ejecutar las pruebas con Supertest, sin iniciar el servidor por separado:

```sh
npm test
```
