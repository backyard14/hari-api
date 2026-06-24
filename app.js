const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({
    name: 'Hari',
    role: 'Senior Software Engineer',
    message: 'Hello from my first API'
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});