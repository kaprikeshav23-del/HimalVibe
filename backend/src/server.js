require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN }));
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/auth', authRoutes);
// Generic resource routes
const resources = ['tours','destinations','bookings','customers','blogs','galleries'];
resources.forEach(r => {
  const router = express.Router();
  router.get('/', (req,res)=>res.json({ message: r + ' list' }));
  router.post('/', (req,res)=>res.status(201).json({ message: r + ' created' }));
  app.use('/api/'+r, router);
});
app.use((err,req,res,next)=>{ console.error(err); res.status(500).json({message:'Server error'}); });
const port = process.env.PORT || 5000;
connectDB().then(()=>app.listen(port,()=>console.log('Server on '+port))).catch(e=>{console.error(e);process.exit(1);});
