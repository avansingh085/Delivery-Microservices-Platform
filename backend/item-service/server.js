import express from 'express';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import connectDB from './config/db.js';
import cors from 'cors';
import ItemRoutes from './routes/item.routes.js';
import cookieParser from 'cookie-parser';
import { connectConsumer, connectProducer } from './config/kafka.js';
import { consumeItemEvents } from './kafka/item.consumer.js';
import { FRONTEND_URL } from './config/server.config.js';

const app = express();
app.use(express.json());
app.use(cookieParser());

connectDB();
connectConsumer();
connectProducer();
consumeItemEvents();

const allowedOrigins = (FRONTEND_URL || 'http://13.126.237.192:5173,http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }
        callback(new Error(`CORS blocked origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.get('/health', (req, res) => {
    return res.send('server running!');
});

app.use('/', ItemRoutes);
app.use(globalErrorHandler);

app.listen(5002, () => {
    console.log('server running port', 5002);
});