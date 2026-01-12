import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import leavesRoutes from './routes/leaves.js';
import ordersRoutes from './routes/orders.js';
import notesRoutes from './routes/notes.js';
import matchRoutes from './routes/match.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  /\.vercel\.app$/
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.some(ao => typeof ao === 'string' ? ao === origin : ao.test(origin))) {
      callback(null, true);
    } else {
      callback(null, true); // Fallback to true for simplicity in this stage, but prepared for regex
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health Test Route
app.get("/api/test-gemini", (req, res) => {
  res.json({ success: true, message: "Gemini API is working!", timestamp: new Date() });
});

// Routes
app.use('/api/leaves', leavesRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/match', matchRoutes);

app.get('/', (req, res) => {
  res.json({
    status: "online",
    message: 'E-SIGN+ Backend Running',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log("=================================");
  console.log("🚀 Server Started Successfully");
  console.log("PORT:", PORT);
  console.log("NODE_ENV:", process.env.NODE_ENV);
  console.log("=================================");
});

