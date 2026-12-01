const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'hola mundo IAW', datetime: new Date().toISOString() });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Microservicio -- escuchando en el puerto 3000');
  });
}

module.exports = app;
