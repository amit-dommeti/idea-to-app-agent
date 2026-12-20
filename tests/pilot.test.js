import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleAttempts, scorePilot, pilotMarkdown } from '../public/pilot.js';

test('three of five sample attempts meet the brief’s rule', () => {
  assert.deepEqual(scorePilot(sampleAttempts()), {
    outcomes:['Pass','Pass','Pass','Too slow','Math fix'],
    passed:3,
    verdict:'Continue'
  });
});

test('five minutes exactly is too slow and flips the decision', () => {
  const attempts = sampleAttempts();
  attempts[2].seconds = 300;
  assert.equal(scorePilot(attempts).passed,2);
  assert.equal(scorePilot(attempts).verdict,'Revise');
  attempts[2].seconds = 299;
  assert.equal(scorePilot(attempts).verdict,'Continue');
});

test('a math fix disqualifies a fast attempt and resetting restores the sample', () => {
  const attempts = sampleAttempts();
  attempts[0].corrected = true;
  assert.equal(scorePilot(attempts).passed,2);
  attempts[4].corrected = false;
  assert.equal(scorePilot(attempts).passed,3);
  assert.equal(sampleAttempts()[0].corrected,false);
  assert.equal(sampleAttempts()[4].corrected,true);
});

test('the export labels mock data and omits a pilot that has not run', () => {
  assert.equal(pilotMarkdown(null),'');
  const attempts = sampleAttempts();
  attempts[2].seconds = 300;
  const text = pilotMarkdown(attempts);
  assert.match(text,/Fictional attempts/);
  assert.match(text,/Revise · 2 of 5 passed/);
  assert.match(text,/3\. 5m 00s · No correction · Too slow/);
  assert.match(text,/5\. 4m 30s · Correction needed · Math fix/);
});

test('incomplete or invalid attempts cannot produce a verdict', () => {
  const attempts = sampleAttempts();
  assert.throws(() => scorePilot(attempts.slice(1)),RangeError);
  attempts[0].seconds = -1;
  assert.throws(() => scorePilot(attempts),RangeError);
  attempts[0] = {seconds:100};
  assert.throws(() => scorePilot(attempts),RangeError);
});
