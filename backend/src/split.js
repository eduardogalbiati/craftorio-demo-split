// Bill splitting: the money math of the app, in cents to avoid floating point surprises.

/** Converts a value in reais (e.g. 12.5) to whole cents (1250). */
export function toCents(value) {
  return Math.round(Number(value) * 100);
}

/** The tip in cents for a total in cents and a percentage (10 = 10%). */
export function tipCents(totalCents, percent) {
  if (percent < 0) throw new RangeError('percent must be 0 or more');
  if (percent > 100) throw new RangeError('percent must be 100 or less');
  return Math.round((totalCents * percent) / 100);
}

/**
 * Splits a bill among people.
 * Returns { total, tip, perPerson } in cents, where perPerson is a list with one share per person.
 * The shares add up to total: the cents left over go to the first people, one each.
 */
export function splitBill(totalCents, people, percent = 0) {
  if (!Number.isInteger(totalCents)) throw new RangeError('totalCents must be a whole number');
  if (!Number.isInteger(people) || people < 1) throw new Error('people must be a whole number of at least 1');
  const tip = tipCents(totalCents, percent);
  const total = totalCents + tip;
  const share = Math.floor(total / people);
  const remainder = total - share * people;
  const perPerson = Array.from({ length: people }, (_, i) => share + (i < remainder ? 1 : 0));
  return { total, tip, perPerson };
}
