import express from 'express';
import { createRequest, getRequests, updateRequest } from '../controllers/requestController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.post('/', protect, createRequest);
router.get('/', protect, getRequests);
router.patch('/:id', protect, updateRequest);
export default router;
