import { v4 as uuid } from 'uuid';
import { ISubscriptionService } from '../ports/inbound/ISubscriptionService';
import { ISubscriptionRepository } from '../ports/outbound/ISubscriptionRepository';
import { ICustomerRepository } from '../ports/outbound/ICustomerRepository';
import { IPayUGateway } from '../ports/outbound/IPayUGateway';
import { Subscription } from '../domain/entities/Subscription';
import { PayUException } from '../domain/exceptions/PayUException';

export class SubscriptionService implements ISubscriptionService {
  constructor(
    private readonly subscriptionRepo: ISubscriptionRepository,
    private readonly customerRepo: ICustomerRepository,
    private readonly payuGateway: IPayUGateway,
  ) {}

  async create(
    customerId: string,
    planName: string,
    amount: number,
    currency: string,
    frequency: string,
  ): Promise<Subscription> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new PayUException('Customer not found', 'CUSTOMER_NOT_FOUND', 404);

    const nextBilling = new Date();
    nextBilling.setMonth(nextBilling.getMonth() + 1);

    const subscription = new Subscription(
      uuid(),
      customerId,
      null,
      'PENDING',
      uuid(),
      planName,
      amount,
      currency,
      frequency,
      nextBilling,
      new Date(),
    );

    const response = await this.payuGateway.createSubscription(
      { id: customer.id, email: customer.email, name: customer.name },
      { planId: subscription.planId, planName, amount, currency, frequency },
    );

    const updated = new Subscription(
      subscription.id,
      subscription.customerId,
      response.subscriptionId,
      'ACTIVE',
      subscription.planId,
      subscription.planName,
      subscription.amount,
      subscription.currency,
      subscription.frequency,
      subscription.nextBillingDate,
      subscription.createdAt,
    );

    await this.subscriptionRepo.save(updated);
    return updated;
  }

  async cancel(subscriptionId: string): Promise<Subscription> {
    const subscription = await this.subscriptionRepo.findById(subscriptionId);
    if (!subscription) throw new PayUException('Subscription not found', 'SUBSCRIPTION_NOT_FOUND', 404);

    if (subscription.payuSubscriptionId) {
      await this.payuGateway.cancelSubscription(subscription.payuSubscriptionId);
    }

    const updated = new Subscription(
      subscription.id,
      subscription.customerId,
      subscription.payuSubscriptionId,
      'CANCELLED',
      subscription.planId,
      subscription.planName,
      subscription.amount,
      subscription.currency,
      subscription.frequency,
      subscription.nextBillingDate,
      subscription.createdAt,
    );

    await this.subscriptionRepo.update(updated);
    return updated;
  }

  async getByCustomer(customerId: string): Promise<Subscription[]> {
    return this.subscriptionRepo.findByCustomerId(customerId);
  }
}
