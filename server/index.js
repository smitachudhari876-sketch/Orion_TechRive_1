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

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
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
  res.json({ status: "online", message: 'E-SIGN+ Backend Running' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
    stack: err.stack
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
