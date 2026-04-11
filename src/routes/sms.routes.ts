import { Router } from 'express';
import { smsWebhookController } from '../controllers/sms.controller';

const smsRouter = Router();

smsRouter.post('/webhooks/sms', smsWebhookController);

export { smsRouter };
