
const express = require('express');
const router = express.Router();

router.post('/add', (req,res)=>{
  console.log("Lead Added:", req.body);
  res.redirect('/dashboard.html');
});

module.exports = router;
