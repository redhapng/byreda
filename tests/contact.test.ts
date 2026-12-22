import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import contact from '../netlify/functions/contact.ts';

const good = { name: 'Test Person', email: 'test@example.com', type: 'One thumbnail', budget: '', message: 'A documentary about lighthouses, out next week.' };
let ip = 0;
const send = (body: unknown, { headers = {}, method = 'POST', from = `ip-${++ip}` }: { headers?: Record<string, string>; method?: string; from?: string } = {}) =>
  contact(
    new Request('https://byreda.art/api/contact', {
      method,
      headers: { origin: 'https://byreda.art', 'content-type': 'application/json', ...headers },
      body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
    }),
    { ip: from } as never,
  );

let sent: { url: string; init: RequestInit }[];
beforeEach(() => {
  sent = [];
  Object.assign(process.env, { RESEND_API_KEY: 'test-key', CONTACT_TO: 'owner@example.com', CONTACT_FROM: 'site@example.com' });
  mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => (sent.push({ url, init }), new Response('{}')));
  mock.method(console, 'error', () => {});
});

test('sends a valid inquiry as plain text with the visitor as reply-to', async () => {
  const res = await send({ ...good, message: '<script>alert(1)</script> is just text here' });
  assert.equal(res.status, 200);
  const mail = JSON.parse(sent[0].init.body as string);
  assert.equal(mail.reply_to, good.email);
  assert.deepEqual(mail.to, ['owner@example.com']);
  assert.equal(mail.html, undefined);
});

test('rejects invalid fields and sends nothing', async () => {
  for (const [field, value] of [['name', ''], ['name', 'x'.repeat(81)], ['email', 'nope'], ['email', 'a@b.com\nBcc: c@d.com'], ['type', 'hack'], ['budget', 'free'], ['message', 'short'], ['message', 'x'.repeat(4001)], ['message', { $ne: 1 }]] as const) {
    const res = await send({ ...good, [field]: value });
    assert.equal(res.status, 422, `${field}: ${JSON.stringify(value).slice(0, 30)}`);
    assert.ok((await res.json()).errors[field]);
  }
  assert.equal(sent.length, 0);
});

test('a line break in the name cannot reach the subject line', async () => {
  await send({ ...good, name: 'Eve\r\nBcc: x@y.com' });
  assert.doesNotMatch(JSON.parse(sent[0].init.body as string).subject, /[\r\n]/);
});

test('refuses other origins, missing origin, other methods and other content types', async () => {
  assert.equal((await send(good, { headers: { origin: 'https://evil.example' } })).status, 403);
  assert.equal((await send(good, { headers: { origin: '' } })).status, 403);
  assert.equal((await send(good, { method: 'GET' })).status, 405);
  assert.equal((await send(good, { headers: { 'content-type': 'text/plain' } })).status, 415);
  assert.equal(sent.length, 0);
});

test('refuses broken, non-object and oversized bodies', async () => {
  assert.equal((await send('{')).status, 400);
  assert.equal((await send('null')).status, 400);
  assert.equal((await send('[]')).status, 400);
  assert.equal((await send({ ...good, message: 'x'.repeat(30_000) })).status, 413);
});

test('honeypot looks successful but sends nothing', async () => {
  assert.equal((await send({ ...good, website: 'spam.example' })).status, 200);
  assert.equal(sent.length, 0);
});

test('sixth message from one visitor is limited, others are not', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await send(good, { from: 'same' })).status, 200);
  const res = await send(good, { from: 'same' });
  assert.equal(res.status, 429);
  assert.equal(res.headers.get('retry-after'), '600');
  assert.equal((await send(good)).status, 200);
});

test('missing configuration and provider errors never leak details', async () => {
  delete process.env.RESEND_API_KEY;
  const a = await send(good);
  assert.equal(a.status, 503);
  assert.doesNotMatch(await a.text(), /RESEND|KEY/);
  process.env.RESEND_API_KEY = 'test-key';
  mock.method(globalThis, 'fetch', async () => new Response('secret detail', { status: 500 }));
  const b = await send(good);
  assert.equal(b.status, 502);
  assert.doesNotMatch(await b.text(), /secret|500/);
});
