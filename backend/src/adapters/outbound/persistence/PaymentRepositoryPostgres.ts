import pool from './DatabaseConnection';
import { IPaymentRepository } from '../../../core/ports/outbound/IPaymentRepository';
import { Payment } from '../../../core/domain/entities/Payment';
import { Money } from '../../../core/domain/value-objects/Money';
import { Currency } from '../../../core/domain/value-objects/Currency';
import { PaymentStatus } from '../../../core/domain/value-objects/PaymentStatus';
import { PaymentMethod } from '../../../core/domain/value-objects/PaymentMethod';

export class PaymentRepositoryPostgres implements IPaymentRepository {
  async findById(id: string): Promise<Payment | null> {
    const result = await pool.query('SELECT * FROM payments WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async findByCustomerId(customerId: string): Promise<Payment[]> {
    const result = await pool.query('SELECT * FROM payments WHERE customer_id = $1 ORDER BY created_at DESC', [customerId]);
    return result.rows.map(this.mapRow);
  }

  async findByPayUTransactionId(transactionId: string): Promise<Payment | null> {
    const result = await pool.query('SELECT * FROM payments WHERE payu_transaction_id = $1', [transactionId]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async save(payment: Payment): Promise<void> {
    await pool.query(
      `INSERT INTO payments (id, customer_id, amount, currency, status, payu_transaction_id, description, payment_method, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        payment.id,
        payment.customerId,
        payment.amount.amount,
        payment.currency,
        payment.status,
        payment.payuTransactionId,
        payment.description,
        payment.paymentMethod,
        payment.createdAt,
      ],
    );
  }

  async update(payment: Payment): Promise<void> {
    await pool.query(
      `UPDATE payments SET status = $1, payu_transaction_id = $2 WHERE id = $3`,
      [payment.status, payment.payuTransactionId, payment.id],
    );
  }

  private mapRow(row: any): Payment {
    return new Payment(
      row.id,
      row.customer_id,
      new Money(row.amount, row.currency as Currency),
      row.currency as Currency,
      row.status as PaymentStatus,
      row.payu_transaction_id,
      row.description,
      row.payment_method as PaymentMethod,
      row.created_at,
    );
  }
}
