
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const session = require('express-session');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const leadRoutes = require('./routes/leads');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'ai-first-crm-secret',
  resave: false,
  saveUninitialized: false
}));

app.use(express.static('public'));
app.use('/auth', authRoutes);
app.use('/leads', leadRoutes);

app.listen(3000, () => {
  console.log("AI-FIRST CRM running on http://localhost:3000");
});
