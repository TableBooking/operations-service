import { restaurantLayout } from './restaurant-layout.js';
import { restaurantPlanV2 } from './restaurant-layout-v2.js';

const seating = restaurantLayout.map(table => ({ ...table, ...restaurantPlanV2.find(position => position.id === table.id) }));

// Idempotent demo catalog. Existing rows and reservations are preserved.
export const operationsSeedSql = `
INSERT INTO restaurants(id,name,address,phone,timezone) VALUES
 ('rest-001','Nhà hàng Demo','Đà Nẵng','0236000000','Asia/Ho_Chi_Minh')
ON CONFLICT(id) DO NOTHING;
INSERT INTO dining_areas(id,restaurant_id,name) VALUES
 ('main','rest-001','Sảnh chính'),
 ('garden','rest-001','Sân vườn'),
 ('private','rest-001','Private dining')
ON CONFLICT(id) DO NOTHING;
INSERT INTO dining_tables(id,area_id,name,capacity,floor,plan_x,plan_y) VALUES
 ${seating.map(t => `('${t.id}','${t.area}','${t.name}',${t.capacity},${t.floor},${t.x},${t.y})`).join(',\n ')}
ON CONFLICT(id) DO NOTHING;
INSERT INTO service_slot_configs(code,restaurant_id,starts_at_local,ends_at_local) VALUES
 ('lunch','rest-001','11:30','13:00'),('dinner','rest-001','18:00','19:30')
ON CONFLICT(code) DO NOTHING;
`;
