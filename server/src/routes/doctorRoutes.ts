import express from 'express';
import { updateAvailability } from '../controllers/doctorController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// POST /api/doctor/availability
// Χρησιμοποιούμε το 'protect' γιατί πρέπει να ξέρουμε ΠΟΙΟΣ γιατρός κάνει το αίτημα
router.post('/availability', protect, updateAvailability);

export default router;