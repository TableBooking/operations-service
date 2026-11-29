import type { Channel } from 'amqplib';

// Shared topology is provisioned by Infrastructure. Operations can redeclare
// its own resources with its service account, without managing other queues.
export async function declareOperationsTopology(channel: Channel, exchange: string, queue: string): Promise<void> {
  await channel.assertExchange(exchange, 'topic', { durable: true });
  await channel.assertExchange('restaurant.dlx', 'direct', { durable: true });
  await channel.assertExchange('restaurant.retry', 'direct', { durable: true });
  await channel.assertQueue(`${queue}.dlq`, { durable: true });
  await channel.bindQueue(`${queue}.dlq`, 'restaurant.dlx', queue);
  await channel.assertQueue(queue, { durable: true, arguments: {
    'x-dead-letter-exchange': 'restaurant.dlx', 'x-dead-letter-routing-key': queue,
  } });
  for (const key of ['booking.requested.v1', 'booking.cancel-requested.v1', 'payment.deposit-updated.v1']) {
    await channel.bindQueue(queue, exchange, key);
  }
  await channel.assertQueue(`${queue}.retry`, { durable: true, arguments: {
    'x-message-ttl': 5000, 'x-dead-letter-exchange': '', 'x-dead-letter-routing-key': queue,
  } });
  await channel.bindQueue(`${queue}.retry`, 'restaurant.retry', queue);
}
