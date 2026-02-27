
const express = require('express');
const router = express.Router();

router.post('/signup', (req,res)=>{
  res.redirect('/index.html');
});

router.post('/login', (req,res)=>{
  req.session.user = req.body.email;
  res.redirect('/dashboard.html');
});

router.get('/logout', (req,res)=>{
  req.session.destroy();
  res.redirect('/index.html');
});

module.exports = router;
