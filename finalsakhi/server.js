const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static('public'));

app.post('/submit-application', (req, res) => {
  const { name, email, resume } = req.body;

  // Process and store the application data as needed.
  // This is a simplified example, and you may want to use a database to store the data.

  res.json({ message: 'Application submitted successfully!' });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
