import { test } from 'node:test';
import assert from 'node:assert/strict';

// The service-fee table the team is still discussing: kept red until the numbers are agreed.
test('the service fee for a party of 10 is 13%', () => {
  const serviceFee = (people) => (people >= 10 ? 12 : 10);
  assert.equal(serviceFee(10), 13);
});
