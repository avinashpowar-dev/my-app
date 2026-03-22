const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-cache');
  next();
});

app.get('/test', (req, res) => {
  res.set('Content-Type', 'application/yaml');
  const yamlData = `message: API is working!
dummyData:
  - id: 1
    name: Alice
    age: 25
  - id: 2
    name: Bob
    age: 30
  - id: 3
    name: Charlie
    age: 35`;
  res.send(yamlData);
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});