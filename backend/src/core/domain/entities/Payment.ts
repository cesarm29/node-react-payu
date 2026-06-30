import { Money } from '../value-objects/Money';
import { Currency } from '../value-objects/Currency';
import { PaymentStatus } from '../value-objects/PaymentStatus';
import { PaymentMethod } from '../value-objects/PaymentMethod';

export class Payment {
  constructor(
    public readonly id: string,
    public readonly customerId: string,
    public readonly amount: Money,
    public readonly currency: Currency,
    public readonly status: PaymentStatus,
    public readonly payuTransactionId: string | null,
    public readonly description: string,
    public readonly paymentMethod: PaymentMethod,
    public readonly createdAt: Date,
  ) {}
}
