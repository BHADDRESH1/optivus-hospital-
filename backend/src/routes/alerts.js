import express from 'express';
import {
  getAlerts,
  getAlertById,
  createAlert,
  updateAlert,
  deleteAlert,
  checkOverdueTasks
} from '../controllers/alertController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all alerts
router.get('/', getAlerts);

// Check and create alerts for overdue tasks (admin or supervisor only)
router.post('/check-overdue', requireRole('admin'), checkOverdueTasks);

// Get single alert
router.get('/:id', getAlertById);

// Create alert (admin or supervisor only)
router.post('/', requireRole('admin'), createAlert);

// Update alert
router.put('/:id', updateAlert);

// Delete alert (admin only)
router.delete('/:id', requireRole('admin'), deleteAlert);

export default router;

