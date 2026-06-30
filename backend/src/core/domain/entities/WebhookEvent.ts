export class WebhookEvent {
  constructor(
    public readonly id: string,
    public readonly payuEventId: string,
    public readonly type: string,
    public readonly data: Record<string, unknown>,
    public readonly status: 'RECEIVED' | 'PROCESSED' | 'FAILED',
    public readonly createdAt: Date,
  ) {}
}
