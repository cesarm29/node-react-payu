import { Subscription } from '../../domain/entities/Subscription';

export interface ISubscriptionRepository {
  findById(id: string): Promise<Subscription | null>;
  findByCustomerId(customerId: string): Promise<Subscription[]>;
  findByPayUSubscriptionId(subscriptionId: string): Promise<Subscription | null>;
  save(subscription: Subscription): Promise<void>;
  update(subscription: Subscription): Promise<void>;
}
