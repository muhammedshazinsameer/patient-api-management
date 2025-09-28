const express = require('express');
const { resolve } = require('path');
const connectDB = require('./config/db')
const cors = require('cors')
const PatientRouter = require('./route/patientRoute')

const app = express();
const port = 3010;

app.use(express.json())
app.use(cors())
connectDB()

app.use('/api/Patient',PatientRouter)

app.use(express.static('static'));

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
