import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import * as aiController from '../controllers/ai.controller.js';

const router = Router();

router.post('/generate-resume', requireAuth, aiController.generateResume);
router.post('/generate-cover-letter', requireAuth, aiController.generateCoverLetter);

export default router;
