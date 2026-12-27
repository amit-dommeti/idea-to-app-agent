import test from 'node:test';
import assert from 'node:assert/strict';
import { generate } from '../lib/generate.js';
import { example } from '../public/example.js';
import { deferrals, previewCut, validPlan, markdown, schedule, shortlist, status } from '../public/plan.js';

test('the sample fits five build days and preserves its source', () => {
  const items = shortlist(example.mvpFeatures);
  assert.equal(validPlan(example),true);
  assert.deepEqual(items.map(i => i.selected), [true,true,true,false,false]);
  assert.equal(schedule(items).days.length,7);
  assert.equal(status(schedule(items)), 'At capacity');
  assert.equal(example.mvpFeatures[0].selected, undefined);
});

test('a new payment feature delays the pilot until a tradeoff is made', () => {
  const items = shortlist(example.mvpFeatures);
  items[3].selected = true;
  assert.equal(schedule(items).days.length, 9);
  assert.equal(status(schedule(items)), '2 days over');
  items[2].selected = false;
  assert.equal(schedule(items).days.length, 7);
  assert.equal(schedule(items).days.at(-1).name, 'Test with users');
  items[1].days = 1;
  assert.equal(status(schedule(items)), '1 day free');
  assert.equal(schedule(items).days.at(-2).name, 'Buffer');
});

test('every combination preserves both test days and counts overflow', () => {
  const items = shortlist(example.mvpFeatures);
  for (let mask = 0; mask < 2 ** items.length; mask++) {
    items.forEach((f,i) => {f.selected = Boolean(mask & 2 ** i);});
    const {days,used} = schedule(items);
    assert.equal(days[0].name,'Check assumptions');
    assert.equal(days.at(-1).name,'Test with users');
    assert.equal(days.length,Math.max(7,used + 2));
    assert.equal(days.filter(d => d.index >= 0).length,used);
  }
});

test('brief distinguishes deferred work, reflects changed estimates and escapes raw markup', () => {
  const items = shortlist(example.mvpFeatures);
  items[0].days = 2;
  const result = markdown({...example,targetUser:'<script>test</script>'},items,'Sample brief');
  assert.match(result,/6 of 5 build days · 1 day over/);
  assert.match(result,/## Deferred\n\n- Collect a deposit/);
  assert.match(result,/8\. Test with users/);
  assert.ok(!result.includes('<script>'));
});

test('invalid input or missing credentials cannot trigger generation', async () => {
  let called = false;
  const stub = async () => {called = true;};
  for (const idea of [' ',null,123,'x'.repeat(1601)]) {
    assert.equal((await generate({idea},'stub',stub))[0],400);
  }
  assert.equal((await generate({idea:'brief'}, undefined,stub))[0],503);
  assert.equal(called,false);
});

test('both clients receive consistent names, effort and seven days', async () => {
  const [code, data] = await generate({idea:'  Photo  '},'stub',async idea => {
    assert.equal(idea,'Photo');
    return example;
  });
  assert.equal(code,200);
  assert.deepEqual(data.effortDays,[1,2,2,2,3]);
  assert.equal(data.mvpFeatures[0],'Save a rate card');
  assert.equal(data.sevenDayBuildPlan.length,7);
});

test('malformed model output and provider errors stay out of the response', async () => {
  const invalid = {...example,mvpFeatures:example.mvpFeatures.map(f => ({...f,days:-1}))};
  const refused = async () => {throw new Error('Internal detail');};
  for (const stub of [async () => invalid,refused,async () => ({})]) {
    const [code, data] = await generate({idea:'test'},'stub',stub);
    assert.equal(code,502);
    assert.ok(!JSON.stringify(data).includes('Internal detail'));
  }
});

test('offer two ways to keep the pilot without cutting the quote calculator', () => {
  const items = shortlist(example.mvpFeatures);
  assert.deepEqual(deferrals(items), []);
  items[3].selected = true;
  assert.deepEqual(deferrals(items), [
    {indices:[3],names:['Collect a deposit'],days:2},
    {indices:[2],names:['Share a proposal'],days:2}
  ]);
  assert.equal(items[3].selected, true);
  items[4].selected = true;
  assert.deepEqual(deferrals(items), [
    {indices:[4,3],names:['Sync a calendar','Collect a deposit'],days:5},
    {indices:[4,2],names:['Sync a calendar','Share a proposal'],days:5}
  ]);
  items[0].days = items[1].days = 3;
  assert.deepEqual(deferrals(items), []);
});

test('suggestions fit the budget, preserve priorities and never cut redundant work', () => {
  const items = shortlist(example.mvpFeatures);
  // Each of five features can be deferred or estimated at 1, 2 or 3 days.
  for (let state = 0; state < 4 ** items.length; state++) {
    items.forEach((f,i) => {
      const choice = (state >> (2*i)) & 3;
      f.selected = choice > 0;
      f.days = choice || 1;
    });
    const options = deferrals(items);
    const gap = -schedule(items).balance;
    const coreFits = schedule(items.slice(0,2)).balance >= 0;
    assert.equal(options.length > 0, gap > 0 && coreFits);
    for (const option of options) {
      const cuts = items.slice(2).filter(f => f.selected && option.names.includes(f.name));
      assert.equal(option.names.length, cuts.length);
      assert.equal(option.days, cuts.reduce((sum, f) => sum + f.days, 0));
      assert.ok(option.days >= gap);
      assert.ok(cuts.every(f => option.days - f.days < gap));
    }
  }
});

test('apply either cut and undo to the original day nine plan', () => {
  const items = shortlist(example.mvpFeatures);
  items[3].selected = true;
  const original = structuredClone(items);
  const choices = deferrals(items).map(option => previewCut(items,option));
  assert.match(choices[0].impact,/payment intent/);
  assert.match(choices[1].impact,/by hand/);
  for (const choice of choices) {
    assert.equal(schedule(choice.next).days.length,7);
    assert.equal(schedule(choice.previous).days.length,9);
    assert.deepEqual(choice.previous,original);
    assert.equal(choice.next[1].selected,true);
    assert.notEqual(choice.next[2].selected,choice.next[3].selected);
    const brief = markdown(example,choice.next,'Sample brief',choice);
    assert.ok(brief.includes(choice.impact));
    assert.ok(brief.includes('7. Test with users'));
    assert.ok(!markdown(example,choice.previous,'Sample brief').includes('## Scope decision'));
    choice.next[1].days = 3;
    assert.deepEqual(choice.previous,original);
  }
  assert.deepEqual(items,original);
});

test('a cut targets one ranked item even when the provider repeats a title', () => {
  const items = [1,2,2,2].map(days => ({name:'Same title',days,selected:true}));
  const option = previewCut(items,deferrals(items)[0]);
  assert.deepEqual(option.next.map(f => f.selected),[true,true,true,false]);
  assert.equal(option.impact,'');
});

test('multiple cuts apply together and warn if a pilot prerequisite was manually dropped', () => {
  const items = shortlist(example.mvpFeatures);
  items.forEach(f => f.selected = true);
  const cut = previewCut(items,deferrals(items)[0]);
  assert.equal(cut.days,5);
  assert.deepEqual(cut.next.map(f => f.selected),[true,true,true,false,false]);
  assert.match(cut.impact,/availability/);
  assert.match(cut.impact,/payment intent/);
  items[1].selected = false;
  const incomplete = previewCut(items,deferrals(items)[0]);
  assert.match(incomplete.impact,/Restore the rate card/);
});

test('the sample describes a pricing-only pilot when both delivery features are out of scope', () => {
  const items = shortlist(example.mvpFeatures);
  items[0].days = 3;
  items[3].selected = true;
  const combined = previewCut(items, deferrals(items)[0]);
  assert.deepEqual(combined.next.map(f => f.selected), [true,true,false,false,false]);
  assert.match(combined.impact, /quote speed and accuracy/);
  assert.doesNotMatch(combined.impact, /mock deposit|PDF delivery/);
  assert.ok(markdown(example, combined.next, 'Sample brief', combined).includes(combined.impact));

  items[3].selected = false;
  const proposalOnly = previewCut(items, deferrals(items)[0]);
  assert.equal(proposalOnly.impact, combined.impact);

  items[2].selected = false;
  items[3].selected = true;
  assert.equal(previewCut(items, deferrals(items)[0]).impact, combined.impact);
});
