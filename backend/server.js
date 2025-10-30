const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const uri = process.env.ATLAS_URI || "mongodb://localhost:27017/company_db";
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

const projectsRouter = require('./routes/projects');
const servicesRouter = require('./routes/services');
const certificatesRouter = require('./routes/certificates');
const contentsRouter = require('./routes/contents');

app.use('/projects', projectsRouter);
app.use('/services', servicesRouter);
app.use('/certificates', certificatesRouter);
app.use('/contents', contentsRouter);

app.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === (process.env.ADMIN_PASSWORD || 'password')) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
