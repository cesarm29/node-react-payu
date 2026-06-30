import { Subscription } from '../../domain/entities/Subscription';

export interface ISubscriptionService {
  create(
    customerId: string,
    planName: string,
    amount: number,
    currency: string,
    frequency: string,
  ): Promise<Subscription>;

  cancel(subscriptionId: string): Promise<Subscription>;
  getByCustomer(customerId: string): Promise<Subscription[]>;
}
