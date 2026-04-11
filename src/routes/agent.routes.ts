import { Router } from 'express';
import { agentTestController } from '../controllers/agent.controller';

const agentRouter = Router();

agentRouter.post('/agent/test', agentTestController);

export { agentRouter };
