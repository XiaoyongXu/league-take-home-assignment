const express = require('express');
const multer = require('multer');
const fs = require('fs');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
  res.json({ message: 'Hello, world!' });
})
app.post('/echo', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  fs.readFile(req.file.path, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading file.');
    }
    fs.unlinkSync(req.file.path); // Clean up uploaded file
    res.send(data);
  });
});

const port = 8080;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});