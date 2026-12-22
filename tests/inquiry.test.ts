import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate, mailto } from '../src/data/inquiry.ts';

const good = { name: 'Test Person', email: 'test@example.com', type: 'One thumbnail', budget: '', message: 'Lighthouses & storms?\nOut next week, 100% ready.' };

test('accepts a valid inquiry and rejects bad fields', () => {
  assert.deepEqual(validate(good).errors, {});
  for (const [field, value] of [['name', ''], ['email', 'nope'], ['type', 'x'], ['budget', 'free'], ['message', 'short'], ['message', 'x'.repeat(1501)]])
    assert.ok(field in validate({ ...good, [field]: value }).errors, field);
});

test('the email link keeps special characters and cannot gain extra recipients', () => {
  const url = new URL(mailto('owner@example.com', validate({ ...good, name: 'Eve&bcc=x@y.com' }).data));
  assert.equal(url.pathname, 'owner@example.com');
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.ok(url.searchParams.get('body')!.includes('Lighthouses & storms?\r\nOut next week, 100% ready.'));
});
