import { Request, Response } from 'express';

export const smsWebhookController = (req: Request, res: Response): void => {
  const { from, to, body } = req.body as {
    from?: string;
    to?: string;
    body?: string;
  };

  res.status(202).json({
    ok: true,
    message: 'SMS webhook received',
    payload: {
      from: from ?? null,
      to: to ?? null,
      body: body ?? null
    }
  });
};
