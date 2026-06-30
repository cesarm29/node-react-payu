import { Payment } from '../../domain/entities/Payment';

export interface IPaymentRepository {
  findById(id: string): Promise<Payment | null>;
  findByCustomerId(customerId: string): Promise<Payment[]>;
  findByPayUTransactionId(transactionId: string): Promise<Payment | null>;
  save(payment: Payment): Promise<void>;
  update(payment: Payment): Promise<void>;
}
