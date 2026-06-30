import { PaymentService } from '../../core/services/PaymentService';
import { SubscriptionService } from '../../core/services/SubscriptionService';
import { WebhookService } from '../../core/services/WebhookService';
import { CustomerRepositoryPostgres } from '../outbound/persistence/CustomerRepositoryPostgres';
import { PaymentRepositoryPostgres } from '../outbound/persistence/PaymentRepositoryPostgres';
import { SubscriptionRepositoryPostgres } from '../outbound/persistence/SubscriptionRepositoryPostgres';
import { WebhookEventRepositoryPostgres } from '../outbound/persistence/WebhookEventRepositoryPostgres';
import { PayUApiGateway } from '../outbound/persistence/PayUApiGateway';

const customerRepo = new CustomerRepositoryPostgres();
const paymentRepo = new PaymentRepositoryPostgres();
const subscriptionRepo = new SubscriptionRepositoryPostgres();
const webhookEventRepo = new WebhookEventRepositoryPostgres();
const payuGateway = new PayUApiGateway();

export const paymentService = new PaymentService(paymentRepo, customerRepo, payuGateway);
export const subscriptionService = new SubscriptionService(subscriptionRepo, customerRepo, payuGateway);
export const webhookService = new WebhookService(webhookEventRepo, paymentRepo, subscriptionRepo);
