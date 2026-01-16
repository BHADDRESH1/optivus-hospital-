import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import itemsRoutes from './src/routes/items.js';
import usersRoutes from './src/routes/users.js';
import equipmentRoutes from './src/routes/equipment.js';
import taskRoutes from './src/routes/tasks.js';
import alertRoutes from './src/routes/alerts.js';
import maintenanceLogRoutes from './src/routes/maintenanceLogs.js';
import reportsRoutes from './src/routes/reports.js';
import calendarRoutes from './src/routes/calendar.js';
import aiVerificationRoutes from './src/routes/aiVerification.js';
import { errorHandler } from './src/middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Security
app.use(helmet());

// CORS
const allowedOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({ origin: allowedOrigin, credentials: true }));

// Request logger
app.use(morgan('dev'));

// Body
app.use(express.json());

// Rate limiter
const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Health
app.get('/health', (req, res) => res.json({ ok: true, time: new Date() }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/items', itemsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/maintenance-logs', maintenanceLogRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/ai-verification', aiVerificationRoutes);

// Error handler
app.use(errorHandler);

// Start
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();
