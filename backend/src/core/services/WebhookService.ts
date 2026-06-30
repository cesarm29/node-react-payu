import { v4 as uuid } from 'uuid';
import { IWebhookService } from '../ports/inbound/IWebhookService';
import { IWebhookEventRepository } from '../ports/outbound/IWebhookEventRepository';
import { IPaymentRepository } from '../ports/outbound/IPaymentRepository';
import { ISubscriptionRepository } from '../ports/outbound/ISubscriptionRepository';
import { WebhookEvent } from '../domain/entities/WebhookEvent';
import { Payment } from '../domain/entities/Payment';
import { Subscription } from '../domain/entities/Subscription';
import { PaymentStatus } from '../domain/value-objects/PaymentStatus';

export class WebhookService implements IWebhookService {
  constructor(
    private readonly webhookEventRepo: IWebhookEventRepository,
    private readonly paymentRepo: IPaymentRepository,
    private readonly subscriptionRepo: ISubscriptionRepository,
  ) {}

  async processEvent(event: Record<string, unknown>): Promise<void> {
    const payuEventId = (event as any).id || uuid();
    const type = (event as any).type || 'UNKNOWN';

    const existing = await this.webhookEventRepo.findByPayUEventId(payuEventId);
    if (existing) return;

    const webhookEvent = new WebhookEvent(
      uuid(),
      payuEventId,
      type,
      event,
      'RECEIVED',
      new Date(),
    );

    await this.webhookEventRepo.save(webhookEvent);

    try {
      if (type === 'PAYMENT_CONFIRMATION') {
        await this.handlePaymentConfirmation(event);
      } else if (type === 'SUBSCRIPTION_CONFIRMATION') {
        await this.handleSubscriptionConfirmation(event);
      }

      const processed = new WebhookEvent(
        webhookEvent.id,
        webhookEvent.payuEventId,
        webhookEvent.type,
        webhookEvent.data,
        'PROCESSED',
        webhookEvent.createdAt,
      );
      await this.webhookEventRepo.update(processed);
    } catch {
      const failed = new WebhookEvent(
        webhookEvent.id,
        webhookEvent.payuEventId,
        webhookEvent.type,
        webhookEvent.data,
        'FAILED',
        webhookEvent.createdAt,
      );
      await this.webhookEventRepo.update(failed);
    }
  }

  async handlePaymentConfirmation(event: Record<string, unknown>): Promise<void> {
    const data = event as any;
    const transactionId = data.transactionId;
    if (!transactionId) return;

    const payment = await this.paymentRepo.findByPayUTransactionId(transactionId);
    if (!payment) return;

    const newStatus = data.status === 'APPROVED' ? PaymentStatus.APPROVED : PaymentStatus.DECLINED;
    const updated = new Payment(
      payment.id,
      payment.customerId,
      payment.amount,
      payment.currency,
      newStatus,
      payment.payuTransactionId,
      payment.description,
      payment.paymentMethod,
      payment.createdAt,
    );
    await this.paymentRepo.update(updated);
  }

  async handleSubscriptionConfirmation(event: Record<string, unknown>): Promise<void> {
    const data = event as any;
    const payuSubscriptionId = data.subscriptionId;
    if (!payuSubscriptionId) return;

    const subscription = await this.subscriptionRepo.findByPayUSubscriptionId(payuSubscriptionId);
    if (!subscription) return;

    const updated = new Subscription(
      subscription.id,
      subscription.customerId,
      subscription.payuSubscriptionId,
      data.status || 'ACTIVE',
      subscription.planId,
      subscription.planName,
      subscription.amount,
      subscription.currency,
      subscription.frequency,
      subscription.nextBillingDate,
      subscription.createdAt,
    );
    await this.subscriptionRepo.update(updated);
  }
}
