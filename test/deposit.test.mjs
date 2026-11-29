import test from 'node:test';
import assert from 'node:assert/strict';
import { depositAllowsConfirmation } from '../src/operations/deposit-policy.ts';

test('new reservations require a fully paid deposit for the correct owner and party size', () => {
  const reservation={deposit_required:true,customer_id:'owner',party_size:4};
  const deposit={status:'PAID',customer_id:'owner',party_size:4,amount_vnd:200000};
  assert.equal(depositAllowsConfirmation(reservation,deposit),true);
  for(const value of [undefined,...['PENDING','EXPIRED','CANCELLED'].map(status=>({...deposit,status})),
    {...deposit,customer_id:'other'}, {...deposit,party_size:1}, {...deposit,amount_vnd:0}]) {
    assert.equal(depositAllowsConfirmation(reservation,value),false);
  }
  assert.equal(depositAllowsConfirmation({...reservation,deposit_required:false}),true);
});
