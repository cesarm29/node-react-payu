import pool from './DatabaseConnection';
import { IWebhookEventRepository } from '../../../core/ports/outbound/IWebhookEventRepository';
import { WebhookEvent } from '../../../core/domain/entities/WebhookEvent';

export class WebhookEventRepositoryPostgres implements IWebhookEventRepository {
  async findByPayUEventId(eventId: string): Promise<WebhookEvent | null> {
    const result = await pool.query('SELECT * FROM webhook_events WHERE payu_event_id = $1', [eventId]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async save(event: WebhookEvent): Promise<void> {
    await pool.query(
      `INSERT INTO webhook_events (id, payu_event_id, type, data, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [event.id, event.payuEventId, event.type, JSON.stringify(event.data), event.status, event.createdAt],
    );
  }

  async update(event: WebhookEvent): Promise<void> {
    await pool.query(
      `UPDATE webhook_events SET status = $1 WHERE id = $2`,
      [event.status, event.id],
    );
  }

  private mapRow(row: any): WebhookEvent {
    return new WebhookEvent(
      row.id,
      row.payu_event_id,
      row.type,
      typeof row.data === 'string' ? JSON.parse(row.data) : row.data,
      row.status,
      row.created_at,
    );
  }
}
