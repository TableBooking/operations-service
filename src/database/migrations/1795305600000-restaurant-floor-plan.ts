import type { MigrationInterface, QueryRunner } from 'typeorm';
import { restaurantLayout } from '../restaurant-layout.js';

export class RestaurantFloorPlan1795305600000 implements MigrationInterface {
  name = 'RestaurantFloorPlan1795305600000';
  async up(q: QueryRunner): Promise<void> {
    await q.query(`ALTER TABLE operations.dining_tables
      ADD COLUMN floor integer NOT NULL DEFAULT 1 CHECK (floor IN (1,2)),
      ADD COLUMN plan_x integer CHECK (plan_x BETWEEN 0 AND 1000),
      ADD COLUMN plan_y integer CHECK (plan_y BETWEEN 0 AND 680);
      ALTER TABLE operations.reservations ADD COLUMN requested_table_ids text[] NOT NULL DEFAULT '{}',
        ADD COLUMN table_ids text[] NOT NULL DEFAULT '{}';
      UPDATE operations.reservations SET table_ids=ARRAY[table_id] WHERE table_id IS NOT NULL;
      ALTER TABLE operations.table_allocations DROP CONSTRAINT ux_allocation_per_booking;
      ALTER TABLE operations.table_allocations ADD CONSTRAINT ux_allocation_booking_table UNIQUE(booking_id,table_id);`);
    // Apply the new plan to existing demo seating without replacing reservations.
    for (const t of restaurantLayout) {
      await q.query(`UPDATE operations.dining_tables SET floor=$2,plan_x=$3,plan_y=$4 WHERE id=$1`, [t.id,t.floor,t.x,t.y]);
    }
    // Preserve capacity for existing future parties that would no longer fit P01.
    await q.query(`UPDATE operations.dining_tables SET capacity=8,name='Olive room' WHERE id='P01'
      AND NOT EXISTS (SELECT 1 FROM operations.reservations WHERE table_id='P01'
        AND party_size>8 AND state IN ('CONFIRMED','CHECKED_IN','SEATED') AND left(slot_id,10)>=current_date::text)`);
  }
  async down(): Promise<void> { throw new Error('Use a reviewed forward migration to preserve seating allocations'); }
}
