import type { MigrationInterface, QueryRunner } from 'typeorm';

export class ReservationDeposits1795824000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE operations.reservations ADD COLUMN deposit_required BOOLEAN NOT NULL DEFAULT FALSE;
      CREATE TABLE operations.deposit_projection (
        booking_id UUID PRIMARY KEY, customer_id UUID NOT NULL, party_size INT NOT NULL CHECK(party_size BETWEEN 1 AND 12),
        amount_vnd INT NOT NULL CHECK(amount_vnd > 0), status TEXT NOT NULL CHECK(status IN ('PENDING','PAID','EXPIRED','CANCELLED')),
        aggregate_version INT NOT NULL CHECK(aggregate_version > 0), updated_at TIMESTAMPTZ NOT NULL
      );`);
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE operations.deposit_projection; ALTER TABLE operations.reservations DROP COLUMN deposit_required');
  }
}
