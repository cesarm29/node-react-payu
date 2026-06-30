import { Router, Request, Response } from 'express';
import { ISubscriptionService } from '../../../core/ports/inbound/ISubscriptionService';

export function SubscriptionController(subscriptionService: ISubscriptionService): Router {
  const router = Router();

  router.post('/', async (req: Request, res: Response) => {
    try {
      const { customerId, planName, amount, currency, frequency } = req.body;
      const subscription = await subscriptionService.create(customerId, planName, amount, currency, frequency);
      res.status(201).json(subscription);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  });

  router.post('/:id/cancel', async (req: Request, res: Response) => {
    try {
      const subscription = await subscriptionService.cancel(req.params.id);
      res.json(subscription);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  });

  router.get('/', async (req: Request, res: Response) => {
    try {
      const customerId = req.query.customerId as string;
      if (!customerId) {
        res.status(400).json({ error: 'customerId is required' });
        return;
      }
      const subscriptions = await subscriptionService.getByCustomer(customerId);
      res.json(subscriptions);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  });

  return router;
}
