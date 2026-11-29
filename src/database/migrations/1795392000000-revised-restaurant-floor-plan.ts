import type { MigrationInterface, QueryRunner } from 'typeorm';
import { restaurantPlanV2 } from '../restaurant-layout-v2.js';

export class RevisedRestaurantFloorPlan1795392000000 implements MigrationInterface {
  name = 'RevisedRestaurantFloorPlan1795392000000';

  async up(query: QueryRunner): Promise<void> {
    for (const table of restaurantPlanV2) {
      await query.query('UPDATE operations.dining_tables SET floor=$2,plan_x=$3,plan_y=$4 WHERE id=$1',
        [table.id,table.floor,table.x,table.y]);
    }
  }

  async down(): Promise<void> {
    throw new Error('Use a forward migration to preserve the reviewed restaurant plan');
  }
}
