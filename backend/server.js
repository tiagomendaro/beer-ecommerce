import express from 'express';
import cors from 'cors';
import products from './data/products.js';
import stockPrice from './data/stock-price.js';

const app = express();
const PORT = 4000;

app.use(cors());

// Returns list of all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Returns stock and price for a given SKU
app.get('/api/stock-price/:sku', (req, res) => {
  const { sku } = req.params;
  const info = stockPrice[sku];

  if (!info) {
    return res.status(404).json({ error: 'SKU not found' });
  }

  res.json(info);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
