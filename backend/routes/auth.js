import { Router } from 'express';
import { register, login, googleAuth, logout, refresh } from '../controllers/authControllers.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleAuth);
router.post('/logout', logout);

export default router;
router.post('/refresh', refresh);
