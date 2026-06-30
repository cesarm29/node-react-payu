export interface IWebhookService {
  processEvent(event: Record<string, unknown>): Promise<void>;
  handlePaymentConfirmation(event: Record<string, unknown>): Promise<void>;
  handleSubscriptionConfirmation(event: Record<string, unknown>): Promise<void>;
}
