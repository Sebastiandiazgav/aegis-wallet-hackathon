const express = require('express');
const app = express();
const PORT = 3000;

console.log('Iniciando el servidor...');

app.get('/', (req, res) => {
  res.send('¡El servidor mínimo está funcionando!');
});

// Le decimos explícitamente que escuche en la dirección 127.0.0.1
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Servidor MÍNIMO escuchando en http://127.0.0.1:${PORT}`);
  console.log('Si ves este mensaje, el servidor se inició correctamente.');
});

console.log('...Script finalizado, el servidor debería seguir corriendo.');

// Mantenemos el proceso vivo
setInterval(() => {}, 1 << 30);