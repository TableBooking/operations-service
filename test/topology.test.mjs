import test from 'node:test';
import assert from 'node:assert/strict';
import { declareOperationsTopology } from '../src/messaging/topology.ts';

test('Operations redeclarations match the shared broker and stay within its service permissions', async () => {
  const calls = [];
  const channel = Object.fromEntries(['assertExchange','assertQueue','bindQueue'].map(method => [method,async (...args) => calls.push([method,...args])]));
  await declareOperationsTopology(channel,'restaurant.events','operations.requests.q');
  const exchangeTypes = Object.fromEntries(calls.filter(call => call[0] === 'assertExchange').map(call => [call[1],call[2]]));
  assert.deepEqual(exchangeTypes,{'restaurant.events':'topic','restaurant.dlx':'direct','restaurant.retry':'direct'});
  const queues = calls.filter(call => call[0] === 'assertQueue');
  assert.deepEqual(queues.map(call => call[1]).sort(),['operations.requests.q','operations.requests.q.dlq','operations.requests.q.retry']);
  const retry = queues.find(call => call[1].endsWith('.retry'))[2];
  assert.deepEqual(retry.arguments,{'x-message-ttl':5000,'x-dead-letter-exchange':'','x-dead-letter-routing-key':'operations.requests.q'});
  assert.ok(calls.some(call => call[0] === 'bindQueue' && call[1] === 'operations.requests.q.dlq' && call[3] === 'operations.requests.q'));
  assert.ok(calls.some(call => call[0] === 'bindQueue' && call[1] === 'operations.requests.q.retry' && call[3] === 'operations.requests.q'));
  assert.ok(calls.some(call => call[0] === 'bindQueue' && call[1] === 'operations.requests.q' && call[2] === 'restaurant.events' && call[3] === 'payment.deposit-updated.v1'));
});
