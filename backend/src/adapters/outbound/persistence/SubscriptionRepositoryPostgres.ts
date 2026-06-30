import pool from './DatabaseConnection';
import { ISubscriptionRepository } from '../../../core/ports/outbound/ISubscriptionRepository';
import { Subscription } from '../../../core/domain/entities/Subscription';

export class SubscriptionRepositoryPostgres implements ISubscriptionRepository {
  async findById(id: string): Promise<Subscription | null> {
    const result = await pool.query('SELECT * FROM subscriptions WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async findByCustomerId(customerId: string): Promise<Subscription[]> {
    const result = await pool.query('SELECT * FROM subscriptions WHERE customer_id = $1 ORDER BY created_at DESC', [customerId]);
    return result.rows.map(this.mapRow);
  }

  async findByPayUSubscriptionId(subscriptionId: string): Promise<Subscription | null> {
    const result = await pool.query('SELECT * FROM subscriptions WHERE payu_subscription_id = $1', [subscriptionId]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async save(subscription: Subscription): Promise<void> {
    await pool.query(
      `INSERT INTO subscriptions (id, customer_id, payu_subscription_id, status, plan_id, plan_name, amount, currency, frequency, next_billing_date, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        subscription.id,
        subscription.customerId,
        subscription.payuSubscriptionId,
        subscription.status,
        subscription.planId,
        subscription.planName,
        subscription.amount,
        subscription.currency,
        subscription.frequency,
        subscription.nextBillingDate,
        subscription.createdAt,
      ],
    );
  }

  async update(subscription: Subscription): Promise<void> {
    await pool.query(
      `UPDATE subscriptions SET status = $1, payu_subscription_id = $2 WHERE id = $3`,
      [subscription.status, subscription.payuSubscriptionId, subscription.id],
    );
  }

  private mapRow(row: any): Subscription {
    return new Subscription(
      row.id,
      row.customer_id,
      row.payu_subscription_id,
      row.status,
      row.plan_id,
      row.plan_name,
      Number(row.amount),
      row.currency,
      row.frequency,
      row.next_billing_date,
      row.created_at,
    );
  }
}
