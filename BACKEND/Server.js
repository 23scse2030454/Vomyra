const express = require('express');
const path = require('path');
const Router = require('./Router');

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, '../FRONTEND')));
app.use('/api', Router);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Vomyra Server running at http://localhost:${PORT}`);
});
