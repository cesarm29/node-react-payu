import { Router, Request, Response } from 'express';
import { IPaymentService } from '../../../core/ports/inbound/IPaymentService';
import { Currency } from '../../../core/domain/value-objects/Currency';
import { PaymentMethod } from '../../../core/domain/value-objects/PaymentMethod';

export function PaymentController(paymentService: IPaymentService): Router {
  const router = Router();

  router.post('/create', async (req: Request, res: Response) => {
    try {
      const { customerId, amount, currency, description, paymentMethod } = req.body;
      const payment = await paymentService.createPayment(
        customerId,
        amount,
        currency as Currency,
        description,
        paymentMethod as PaymentMethod,
      );
      res.status(201).json(payment);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  });

  router.post('/create-pse', async (req: Request, res: Response) => {
    try {
      const { customerId, amount, currency, description, bankCode } = req.body;
      const result = await paymentService.processPSEPayment(
        customerId,
        amount,
        currency as Currency,
        description,
        bankCode,
      );
      res.status(201).json(result);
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
      const payments = await paymentService.getByCustomer(customerId);
      res.json(payments);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  });

  return router;
}
