import express, { Application } from 'express';
import { healthRouter } from './routes/health.routes';
import { smsRouter } from './routes/sms.routes';
import { agentRouter } from './routes/agent.routes';

export const buildApp = (): Application => {
  const app = express();

  app.use(express.json());
  app.use(healthRouter);
  app.use(smsRouter);
  app.use(agentRouter);

  return app;
};
