const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({
    name: 'Hari',
    role: 'Senior Software Engineer',
    message: 'Version 2 branch'
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});