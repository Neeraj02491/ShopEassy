import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productsRoutes.js'
import cartRoutes from './routes/cart.js';
import addressRoutes from './routes/address.js';
import orderRoutes from './routes/order.js';
// dotenv.config();
import analyticsRoutes from './routes/analyticsRoutes.js';
const app= express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use (express.json());

app.use('/api/auth',authRoutes);
app.use('/api/products',productRoutes);

app.use('/api/cart',cartRoutes )
app.use('/api/address',addressRoutes)
app.use('/api/order',orderRoutes);
app.use('/api/analytics', analyticsRoutes);
app.get('/',(req,res)=> {
    res.send("APT is Running...");
});


connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});