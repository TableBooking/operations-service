// Owner-supplied SVGs use 1200 × 840. Persist their centres in the existing
// normalized 1000 × 680 API coordinate space, keeping table IDs and bookings intact.
// This version is also a migration snapshot; use a new version for later layouts.
export const restaurantPlanV2 = [
  { id: 'T01', floor: 1, x: 464, y: 385 },
  { id: 'T02', floor: 1, x: 648, y: 385 },
  { id: 'T03', floor: 1, x: 833, y: 385 },
  { id: 'T04', floor: 1, x: 125, y: 385 },
  { id: 'T05', floor: 1, x: 270, y: 385 },
  { id: 'T06', floor: 1, x: 125, y: 520 },
  { id: 'T07', floor: 1, x: 270, y: 520 },
  { id: 'T08', floor: 1, x: 464, y: 550 },
  { id: 'T09', floor: 1, x: 648, y: 550 },
  { id: 'T10', floor: 1, x: 833, y: 550 },
  { id: 'T11', floor: 2, x: 154, y: 520 },
  { id: 'T12', floor: 2, x: 375, y: 520 },
  { id: 'T13', floor: 2, x: 595, y: 520 },
  { id: 'T14', floor: 2, x: 815, y: 520 },
  { id: 'P01', floor: 1, x: 792, y: 180 },
  { id: 'P02', floor: 2, x: 270, y: 205 },
  { id: 'P03', floor: 2, x: 705, y: 205 },
].map(table => ({ ...table, x: Math.round(table.x / 1200 * 1000), y: Math.round(table.y / 840 * 680) }));
