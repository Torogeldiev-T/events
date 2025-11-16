import express from 'express';
import { body } from 'express-validator';
import { reserveSeat } from '../controllers/bookingController.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = express.Router();

router.post(
    '/reserve',
    [
        body('event_id').isInt().withMessage('event_id must be an integer'),
        body('user_id').isString().withMessage('user_id must be a string'),
    ],
    validateRequest,
    reserveSeat
);

export default router;
