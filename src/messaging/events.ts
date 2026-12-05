import { EVENT_TYPES, createEventValidator, type EventEnvelope } from '@tablebooking/contracts';
import { fail, type Row } from '../operations/domain.js';

export type Event = EventEnvelope<Row>;
const validate = createEventValidator([
  EVENT_TYPES.REQUESTED, EVENT_TYPES.CANCEL_REQUESTED,
  EVENT_TYPES.STATE_CHANGED, EVENT_TYPES.CANCELLATION_REJECTED,
  EVENT_TYPES.DEPOSIT_UPDATED,
]);
export function validateEvent(value: unknown): asserts value is Event {
  if (!validate(value)) fail(400, 'INVALID_EVENT', 'Message does not match the agreed event JSON Schema');
}
