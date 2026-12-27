const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cookieParser());

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/api/users', createProxyMiddleware({
  target: 'http://user-service:5001',
  changeOrigin: true,
  pathRewrite: { '^/api/users': '' }
}));

app.use('/api/orders', createProxyMiddleware({
  target: 'http://order-service:5003',
  changeOrigin: true,
  pathRewrite: { '^/api/orders': '' }
}));

app.use('/api/carts', createProxyMiddleware({
  target: 'http://cart-service:5006',
  changeOrigin: true,
  pathRewrite: { '^/api/carts': '' }
}));

app.use('/api/items', createProxyMiddleware({
  target: 'http://item-service:5002',
  changeOrigin: true,
  pathRewrite: { '^/api/items': '' }
}));

app.use('/api/payments', createProxyMiddleware({
  target: 'http://payment-service:5007',
  changeOrigin: true,
  pathRewrite: { '^/api/payments': '' }
}));

app.listen(8000, () => {
  console.log('API Gateway running on port 8000');
});
