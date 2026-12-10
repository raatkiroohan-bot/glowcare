require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./config/db');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const newsletterRoutes = require('./routes/newsletter');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/ping', (req, res) => {
  res.json({ success: true, pong: true, service: 'glowcare-api', time: new Date().toISOString() });
});

app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', service: 'glowcare-api' });
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/newsletter', newsletterRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/glowcare';
  const dbUp = await connectDB(uri);
  if (!dbUp) {
    console.log('Running with the in-memory product store (12 seed products).');
    console.log('To use MongoDB, start it and set MONGODB_URI in .env, then run `npm run seed`.');
  }
  app.listen(PORT, () => {
    console.log(`GlowCare API running on http://localhost:${PORT}`);
  });
}

start();
