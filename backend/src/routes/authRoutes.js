const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if(!u || !(await u.comparePassword(password))) return res.status(401).json({message:'Invalid credentials'});
  const token = jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET, { expiresIn:'1d' });
  res.json({ token });
});
module.exports = router;
