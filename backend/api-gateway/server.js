const express = require('express');
const cors = require('cors');
const cookieParser=require('cookie-parser');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cookieParser());

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use('/api/users', createProxyMiddleware({
  target: 'http://user-service:5000',
  changeOrigin: true
}));

app.use('/api/orders', createProxyMiddleware({
  target: 'http://order-service:5003',
  changeOrigin: true
}));

app.use('/api/carts', createProxyMiddleware({
  target: 'http://cart-service:5006',
  changeOrigin: true
}));

app.use('/api/items', createProxyMiddleware({
  target: 'http://item-service:5002',
  changeOrigin: true
}));

app.use('/api/payments', createProxyMiddleware({
  target: 'http://payment-service:5007',
  changeOrigin: true
}));

app.listen(8000, () => {
  console.log("API Gateway running on port 8000");
});
