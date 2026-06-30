export interface Payment {
  id: string;
  customerId: string;
  amount: { amount: number; currency: string };
  currency: string;
  status: string;
  payuTransactionId: string | null;
  description: string;
  paymentMethod: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  customerId: string;
  payuSubscriptionId: string | null;
  status: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  frequency: string;
  nextBillingDate: string;
  createdAt: string;
}
