import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateContactForm } from './contactValidation';

test('validateContactForm rejects empty submission with field errors', () => {
  const result = validateContactForm({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects malformed email and short message', () => {
  const result = validateContactForm({
    fullName: 'Riya Sharma',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, undefined);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input', () => {
  const result = validateContactForm({
    fullName: 'Riya Sharma',
    email: 'riya.sharma@company.com',
    subject: 'Business Analyst Opportunity',
    message: 'Hello Aayush, I would like to discuss an entry-level analyst role.',
  });
  assert.equal(result.isValid, true);
  assert.equal(result.isSpam, false);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm flags filled honeypot field as spam', () => {
  const result = validateContactForm({
    fullName: 'Bot User',
    email: 'bot@example.com',
    subject: 'Spam offer',
    message: 'This is a long enough message from a bot.',
    companyWebsite: 'https://spam.example.com',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.isSpam, true);
});

test('buildMailtoHref encodes spaces cleanly without plus signs', () => {
  const href = buildMailtoHref('aayushchandhok19@gmail.com', {
    fullName: 'Riya Sharma',
    email: 'riya@example.com',
    subject: 'Interview Request',
    message: 'Let us connect next week.',
  });
  assert.ok(href.startsWith('mailto:aayushchandhok19@gmail.com?'));
  assert.ok(href.includes('Interview%20Request'));
  assert.ok(!href.includes('Interview+Request'));
  assert.ok(href.includes('Riya%20Sharma'));
});
