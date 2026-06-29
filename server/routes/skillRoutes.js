import express from 'express';
import { createSkill, deleteSkill, getSkills } from '../controllers/skillController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getSkills);
router.post('/', protect, createSkill);
router.delete('/:id', protect, deleteSkill);
export default router;
