import { Router, Request, Response } from 'express';
import { IWebhookService } from '../../../core/ports/inbound/IWebhookService';

export function WebhookController(webhookService: IWebhookService): Router {
  const router = Router();

  router.post('/webhook', async (req: Request, res: Response) => {
    try {
      await webhookService.processEvent(req.body);
      res.status(200).json({ message: 'OK' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
}
