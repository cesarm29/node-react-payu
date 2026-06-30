import { v4 as uuid } from 'uuid';
import { IPaymentService } from '../ports/inbound/IPaymentService';
import { IPaymentRepository } from '../ports/outbound/IPaymentRepository';
import { ICustomerRepository } from '../ports/outbound/ICustomerRepository';
import { IPayUGateway } from '../ports/outbound/IPayUGateway';
import { Payment } from '../domain/entities/Payment';
import { Money } from '../domain/value-objects/Money';
import { Currency } from '../domain/value-objects/Currency';
import { PaymentStatus } from '../domain/value-objects/PaymentStatus';
import { PaymentMethod } from '../domain/value-objects/PaymentMethod';
import { PayUException } from '../domain/exceptions/PayUException';

export class PaymentService implements IPaymentService {
  constructor(
    private readonly paymentRepo: IPaymentRepository,
    private readonly customerRepo: ICustomerRepository,
    private readonly payuGateway: IPayUGateway,
  ) {}

  async createPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    paymentMethod: PaymentMethod,
  ): Promise<Payment> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new PayUException('Customer not found', 'CUSTOMER_NOT_FOUND', 404);

    const payment = new Payment(
      uuid(),
      customerId,
      new Money(amount, currency),
      currency,
      PaymentStatus.PENDING,
      null,
      description,
      paymentMethod,
      new Date(),
    );

    try {
      const response = await this.payuGateway.charge(amount, currency, description, paymentMethod);
      const updated = new Payment(
        payment.id,
        payment.customerId,
        payment.amount,
        payment.currency,
        response.status === 'APPROVED' ? PaymentStatus.APPROVED : PaymentStatus.DECLINED,
        response.transactionId,
        payment.description,
        payment.paymentMethod,
        payment.createdAt,
      );
      await this.paymentRepo.save(updated);
      return updated;
    } catch (error) {
      const failed = new Payment(
        payment.id,
        payment.customerId,
        payment.amount,
        payment.currency,
        PaymentStatus.ERROR,
        null,
        payment.description,
        payment.paymentMethod,
        payment.createdAt,
      );
      await this.paymentRepo.save(failed);
      throw error;
    }
  }

  async processPSEPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    bankCode: string,
  ): Promise<{ payment: Payment; redirectUrl: string }> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new PayUException('Customer not found', 'CUSTOMER_NOT_FOUND', 404);

    const payment = new Payment(
      uuid(),
      customerId,
      new Money(amount, currency),
      currency,
      PaymentStatus.PENDING,
      null,
      description,
      PaymentMethod.PSE,
      new Date(),
    );

    const response = await this.payuGateway.chargePSE(amount, currency, description, bankCode);
    const updated = new Payment(
      payment.id,
      payment.customerId,
      payment.amount,
      payment.currency,
      PaymentStatus.PENDING,
      response.transactionId,
      payment.description,
      payment.paymentMethod,
      payment.createdAt,
    );
    await this.paymentRepo.save(updated);
    return { payment: updated, redirectUrl: response.redirectUrl };
  }

  async getByCustomer(customerId: string): Promise<Payment[]> {
    return this.paymentRepo.findByCustomerId(customerId);
  }

  async getById(id: string): Promise<Payment> {
    const payment = await this.paymentRepo.findById(id);
    if (!payment) throw new PayUException('Payment not found', 'PAYMENT_NOT_FOUND', 404);
    return payment;
  }
}
