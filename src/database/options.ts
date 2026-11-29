import { readFileSync } from 'node:fs';
import type { DataSourceOptions } from 'typeorm';
import type { Environment } from '../config/environment.js';
import { operationEntities } from './entities.js';
import { InitOperations1794268800000 } from './migrations/1794268800000-init-operations.js';
import { PendingCommandEnvelope1794700800000 } from './migrations/1794700800000-pending-command-envelope.js';
import { RestaurantFloorPlan1795305600000 } from './migrations/1795305600000-restaurant-floor-plan.js';
import { RevisedRestaurantFloorPlan1795392000000 } from './migrations/1795392000000-revised-restaurant-floor-plan.js';
import { ReservationDeposits1795824000000 } from './migrations/1795824000000-reservation-deposits.js';

export function databaseOptions(env: Environment): DataSourceOptions {
  return {
    type: 'postgres',
    url: env.DATABASE_URL,
    schema: env.DB_SCHEMA,
    entities: operationEntities,
    migrations: [InitOperations1794268800000, PendingCommandEnvelope1794700800000, RestaurantFloorPlan1795305600000, RevisedRestaurantFloorPlan1795392000000, ReservationDeposits1795824000000],
    migrationsTableName: 'typeorm_migrations',
    migrationsTransactionMode: 'all',
    synchronize: false,
    migrationsRun: false,
    logging: false,
    ssl: env.DB_SSL ? {
      rejectUnauthorized: true,
      ...(env.DB_SSL_CA_PATH ? { ca: readFileSync(env.DB_SSL_CA_PATH, 'utf8') } : {}),
    } : false,
    extra: {
      max: env.DB_POOL_MAX,
      connectionTimeoutMillis: env.DB_CONNECT_TIMEOUT_MS,
      idleTimeoutMillis: 30000,
      statement_timeout: 10000,
      application_name: 'operation-service',
    },
  };
}
