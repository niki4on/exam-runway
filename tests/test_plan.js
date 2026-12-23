const assert = require('assert');
const P = require('../plan.js');
let n = 0; const t = (name, f) => { f(); n++; console.log('ok', name); };

t('parseTopics reads hours', () => {
  const r = P.parseTopics('Algebra | 2h\nGrammar\n\nOptics; 0.5');
  assert.deepStrictEqual(r, [{name:'Algebra',hours:2},{name:'Grammar',hours:1},{name:'Optics',hours:0.5}]);
});
t('rejects past exam date', () => {
  assert.ok(P.buildPlan({today:'2027-01-10',exam:'2027-01-10',topics:[{name:'a',hours:1}]}).error);
});
t('rejects empty topics', () => {
  assert.ok(P.buildPlan({today:'2027-01-01',exam:'2027-01-20',topics:[]}).error);
});
const base = {today:'2027-01-04',exam:'2027-01-25',daysPerWeek:5,minutesPerDay:60,
  topics:[{name:'A',hours:2},{name:'B',hours:1},{name:'C',hours:1.5}]};
t('every topic learned fully before the exam', () => {
  const p = P.buildPlan(base);
  for (const tp of base.topics) {
    const mins = p.days.flatMap(d=>d.sessions).filter(s=>s.topic===tp.name&&s.kind==='learn').reduce((a,s)=>a+s.minutes,0);
    assert.strictEqual(mins, tp.hours*60);
  }
});
t('three reviews and one final check per topic', () => {
  const p = P.buildPlan(base); const all = p.days.flatMap(d=>d.sessions);
  for (const tp of base.topics) {
    assert.strictEqual(all.filter(s=>s.topic===tp.name&&s.kind.startsWith('review')).length, 3);
    assert.strictEqual(all.filter(s=>s.topic===tp.name&&s.kind==='final check').length, 1);
  }
});
t('nothing scheduled on or after the exam day', () => {
  const p = P.buildPlan(base);
  assert.ok(p.days.every(d => d.date < base.exam));
});
t('reviews come after the first study of the topic', () => {
  const all = P.buildPlan(base).days.flatMap(d=>d.sessions);
  for (const tp of base.topics) {
    const first = all.filter(s=>s.topic===tp.name&&s.kind==='learn')[0].date;
    all.filter(s=>s.topic===tp.name&&s.kind.startsWith('review')).forEach(s => assert.ok(s.date > first));
  }
});
t('too much material is flagged', () => {
  const p = P.buildPlan({today:'2027-01-20',exam:'2027-01-25',daysPerWeek:5,minutesPerDay:30,topics:[{name:'Big',hours:20}]});
  assert.strictEqual(p.overloaded, true);
});
t('ics has one event per day', () => {
  const p = P.buildPlan(base); const ics = P.toICS(p,'Exam');
  assert.strictEqual((ics.match(/BEGIN:VEVENT/g)||[]).length, p.days.length);
});
console.log(n + ' tests passed');
