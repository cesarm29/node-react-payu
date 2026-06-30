export class Subscription {
  constructor(
    public readonly id: string,
    public readonly customerId: string,
    public readonly payuSubscriptionId: string | null,
    public readonly status: string,
    public readonly planId: string,
    public readonly planName: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly frequency: string,
    public readonly nextBillingDate: Date,
    public readonly createdAt: Date,
  ) {}
}
