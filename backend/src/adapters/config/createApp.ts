import express from 'express';
import cors from 'cors';
import { PaymentController } from '../inbound/http/PaymentController';
import { SubscriptionController } from '../inbound/http/SubscriptionController';
import { WebhookController } from '../inbound/http/WebhookController';
import { paymentService, subscriptionService, webhookService } from './DependencyInjection';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api/payments', PaymentController(paymentService));
  app.use('/api/subscriptions', SubscriptionController(subscriptionService));
  app.use('/api', WebhookController(webhookService));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'OK' });
  });

  return app;
}
