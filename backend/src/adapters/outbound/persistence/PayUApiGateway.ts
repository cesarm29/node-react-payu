import { createHash } from 'crypto';
import {
  IPayUGateway,
  PayUChargeResponse,
  PayUChargePSEResponse,
  PayUCreateSubscriptionResponse,
} from '../../../core/ports/outbound/IPayUGateway';

const PAYU_API_URL = process.env.PAYU_API_URL || 'https://sandbox.api.payulatam.com/payments-api/4.0/service.cgi';
const PAYU_API_KEY = process.env.PAYU_API_KEY || 'CHANGE_ME_PAYU_API_KEY';
const PAYU_API_LOGIN = process.env.PAYU_API_LOGIN || 'CHANGE_ME_PAYU_API_LOGIN';
const PAYU_MERCHANT_ID = process.env.PAYU_MERCHANT_ID || 'CHANGE_ME_PAYU_MERCHANT_ID';
const PAYU_ACCOUNT_ID = process.env.PAYU_ACCOUNT_ID || 'CHANGE_ME_PAYU_ACCOUNT_ID';

function buildSignature(referenceCode: string, amount: number, currency: string): string {
  const raw = `${PAYU_API_KEY}~${PAYU_API_LOGIN}~${referenceCode}~${amount}~${currency}`;
  return createHash('md5').update(raw).digest('hex');
}

export class PayUApiGateway implements IPayUGateway {
  async charge(
    amount: number,
    currency: string,
    description: string,
    paymentMethod: string,
  ): Promise<PayUChargeResponse> {
    const referenceCode = `PAY_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const signature = buildSignature(referenceCode, amount, currency);

    const body = {
      language: 'en',
      command: 'SUBMIT_TRANSACTION',
      merchant: {
        apiKey: PAYU_API_KEY,
        apiLogin: PAYU_API_LOGIN,
      },
      transaction: {
        order: {
          accountId: PAYU_ACCOUNT_ID,
          referenceCode,
          description,
          language: 'en',
          signature,
          additionalValues: {
            TX_VALUE: {
              value: amount,
              currency,
            },
          },
          buyer: {},
        },
        type: 'AUTHORIZATION_AND_CAPTURE',
        paymentMethod,
        paymentCountry: 'CO',
        deviceSessionId: 'v1srsn',
        ipAddress: '127.0.0.1',
        cookie: 'cookie',
        userAgent: 'Mozilla/4.0',
      },
      test: true,
    };

    const response = await fetch(PAYU_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });

    const data: any = await response.json();
    return {
      transactionId: data.transactionResponse?.transactionId || '',
      status: data.transactionResponse?.state || 'ERROR',
      message: data.transactionResponse?.responseMessage || '',
    };
  }

  async chargePSE(
    amount: number,
    currency: string,
    description: string,
    bankCode: string,
  ): Promise<PayUChargePSEResponse> {
    const referenceCode = `PSE_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const signature = buildSignature(referenceCode, amount, currency);

    const body = {
      language: 'en',
      command: 'SUBMIT_TRANSACTION',
      merchant: {
        apiKey: PAYU_API_KEY,
        apiLogin: PAYU_API_LOGIN,
      },
      transaction: {
        order: {
          accountId: PAYU_ACCOUNT_ID,
          referenceCode,
          description,
          language: 'en',
          signature,
          additionalValues: {
            TX_VALUE: {
              value: amount,
              currency,
            },
          },
          buyer: {},
        },
        type: 'AUTHORIZATION_AND_CAPTURE',
        paymentMethod: 'PSE',
        paymentCountry: 'CO',
        deviceSessionId: 'v1srsn',
        ipAddress: '127.0.0.1',
        cookie: 'cookie',
        userAgent: 'Mozilla/4.0',
        extraParameters: {
          PSE_TRANSACTION_TYPE: 1,
          PSE_FINANCIAL_INSTITUTION_CODE: bankCode,
          PSE_PERSON_TYPE: 'N',
        },
      },
      test: true,
    };

    const response = await fetch(PAYU_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });

    const data: any = await response.json();
    return {
      transactionId: data.transactionResponse?.transactionId || '',
      redirectUrl: data.transactionResponse?.extraParameters?.BANK_URL || '',
    };
  }

  async createSubscription(
    customerInfo: Record<string, unknown>,
    planInfo: Record<string, unknown>,
  ): Promise<PayUCreateSubscriptionResponse> {
    const body = {
      language: 'en',
      command: 'SUBMIT_TRANSACTION',
      merchant: {
        apiKey: PAYU_API_KEY,
        apiLogin: PAYU_API_LOGIN,
      },
      transaction: {
        order: {
          accountId: PAYU_ACCOUNT_ID,
          referenceCode: `SUB_${Date.now()}`,
          description: `Subscription ${planInfo.planName}`,
          language: 'en',
          additionalValues: {
            TX_VALUE: {
              value: planInfo.amount,
              currency: planInfo.currency,
            },
          },
          buyer: {
            emailAddress: customerInfo.email,
            fullName: customerInfo.name,
          },
        },
        type: 'SUBSCRIPTION',
        paymentMethod: 'CREDIT_CARD',
        paymentCountry: 'CO',
        deviceSessionId: 'v1srsn',
        ipAddress: '127.0.0.1',
        cookie: 'cookie',
        userAgent: 'Mozilla/4.0',
        creditCard: {
          processWithoutCvv2: true,
        },
        extraParameters: {
          INSTALLMENTS_NUMBER: 1,
          SUBSCRIPTION_FREQUENCY: planInfo.frequency,
          SUBSCRIPTION_MAX_RETRIES: 3,
        },
      },
      test: true,
    };

    const response = await fetch(PAYU_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });

    const data: any = await response.json();
    return {
      subscriptionId: data.transactionResponse?.subscriptionId || '',
    };
  }

  async cancelSubscription(subscriptionId: string): Promise<void> {
    const body = {
      language: 'en',
      command: 'CANCEL_SUBSCRIPTION',
      merchant: {
        apiKey: PAYU_API_KEY,
        apiLogin: PAYU_API_LOGIN,
      },
      subscriptionId,
    };

    await fetch(PAYU_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  }
}
