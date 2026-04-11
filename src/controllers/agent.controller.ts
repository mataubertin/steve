import { Request, Response } from 'express';
import { agentService } from '../services/agent.service';

export const agentTestController = (req: Request, res: Response): void => {
  const { message } = req.body as { message?: string };
  const result = agentService.testReply(message);

  res.status(200).json(result);
};
