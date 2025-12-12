const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/hello', (_req, res) => {
  res.json({ message: "Hola desde el backend de carlitos" });
});

// Ejemplo POST para integrarlo desde Android
app.post('/api/echo', (req, res) => {
  const body = req.body || {};
  res.json({ received: body });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});

