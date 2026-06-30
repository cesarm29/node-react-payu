import { WebhookEvent } from '../../domain/entities/WebhookEvent';

export interface IWebhookEventRepository {
  findByPayUEventId(eventId: string): Promise<WebhookEvent | null>;
  save(event: WebhookEvent): Promise<void>;
  update(event: WebhookEvent): Promise<void>;
}
