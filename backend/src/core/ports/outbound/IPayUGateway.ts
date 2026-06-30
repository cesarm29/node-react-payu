export interface PayUChargeResponse {
  transactionId: string;
  status: string;
  message: string;
}

export interface PayUChargePSEResponse {
  transactionId: string;
  redirectUrl: string;
}

export interface PayUCreateSubscriptionResponse {
  subscriptionId: string;
}

export interface IPayUGateway {
  charge(
    amount: number,
    currency: string,
    description: string,
    paymentMethod: string,
  ): Promise<PayUChargeResponse>;

  chargePSE(
    amount: number,
    currency: string,
    description: string,
    bankCode: string,
  ): Promise<PayUChargePSEResponse>;

  createSubscription(
    customerInfo: Record<string, unknown>,
    planInfo: Record<string, unknown>,
  ): Promise<PayUCreateSubscriptionResponse>;

  cancelSubscription(subscriptionId: string): Promise<void>;
}
