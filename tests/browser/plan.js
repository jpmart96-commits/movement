// Plan screen (js/plan.js): opens on boot, loads plan_days, a tick reaches
// the server as a PATCH of `ticks` only, a plan rewritten afterwards keeps
// the tick, offline ticks are pushed later, the in-app video opens, and the
// skill chip opens its stage with a working status change.
// Needs playwright. node tests/browser/plan.js
const {chromium}=require('playwright');
const {FakeSB,newDevice,UID}=require('./fake');
const W=ms=>new Promise(r=>setTimeout(r,ms));
const out=process.env.SHOTS||'/tmp';
let fails=0; const ok=(c,m)=>{ console.log((c?'PASS ':'FAIL ')+m); if(!c) fails++; };

// The shared fake knows eq/in only; plan_days also needs gte/lte and PATCH.
class PlanSB extends FakeSB {
  filt(url){
    const base=super.filt(url), extra=[];
    for(const [k,v] of url.searchParams){
      if(v.startsWith('gte.')) extra.push(r=>String(r[k])>=v.slice(4));
      if(v.startsWith('lte.')) extra.push(r=>String(r[k])<=v.slice(4));
    }
    return r=>base(r)&&extra.every(f=>f(r));
  }
  async handle(route,c){
    const req=route.request(); const url=new URL(req.url());
    if(req.method()==='PATCH' && !this.offline){
      const t=url.pathname.replace('/rest/v1/',''), f=this.filt(url), body=JSON.parse(req.postData());
      this.rows(t).forEach((r,i,a)=>{ if(f(r)) a[i]={...r,...body}; });
      (this.patches=this.patches||[]).push({t,body});
      return route.fulfill({status:204,body:''});
    }
    return super.handle(route,c);
  }
}
const day=(date,title)=>({date,title,sessions:[
  {slot:'morning',title:'Morning',blocks:[
    {id:'m1',label:'Crow',dose:'6 × max hold',items:[{name:'crow',link:'https://www.youtube.com/watch?v=abcdefghijk'}],skills:['handbalance.B2']},
    {id:'m2',label:'Juggling',dose:'15 min',items:[],skills:['coord.A2']}]},
  {slot:'evening',title:'Evening',blocks:[{id:'e1',label:'Pull-ups',dose:'5 × 4',items:[],skills:['hanging.B4']}]}]});

(async()=>{
  const browser=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch({executablePath:'/usr/bin/google-chrome'}));
  const sb=new PlanSB(); const T='2026-12-17T08:00:00+00:00'; sb.fakeNowMs=new Date(T).getTime();
  sb.rows('plan_days').push({user_id:UID,date:'2026-12-17',data:day('2026-12-17','Drills · pull'),ticks:{},history:[]});
  sb.rows('plan_days').push({user_id:UID,date:'2026-12-18',data:day('2026-12-18','Crawls'),ticks:{},history:[]});
  sb.rows('plan_days').push({user_id:UID,date:'2026-11-01',data:day('2026-11-01','Old'),ticks:{},history:[]});
  const A=await newDevice(browser,sb,{time:T});
  await A.page.route('https://www.youtube.com/**', r=>r.fulfill({status:200,contentType:'text/html',body:'<html></html>'}));
  await A.page.goto('http://app.local/index.html'); await A.page.clock.runFor(3000); await W(1200);

  ok(await A.page.isVisible('#screen-plan.active'), 'boot opens the Plan screen');
  ok(/Drills · pull/.test(await A.page.textContent('#plan-body')), "today's plan loads from plan_days");
  ok((await A.page.$$('.pl-block')).length===3, 'one row per block');
  ok(!(await A.page.evaluate(()=>!!Plan.days['2026-11-01'])), 'only a window around today is fetched');
  await A.page.screenshot({path:out+'/plan-today.png',fullPage:true});

  // tick
  await A.page.locator('.pl-block .pl-check').first().click(); await W(500);
  ok(await A.page.isVisible('.pl-block.done'), 'tick shows done');
  const row=sb.rows('plan_days').find(r=>r.date==='2026-12-17');
  ok(row.ticks.m1===true, 'tick reaches the server');
  ok(sb.patches && sb.patches.every(p=>Object.keys(p.body).join()==='ticks'), 'the app writes only ticks');
  ok(/1\/3/.test(await A.page.textContent('.pl-count')), 'counter 1/3');

  // Claude rewrites the plan; tick kept
  sb.rows('plan_days').find(r=>r.date==='2026-12-17').data=day('2026-12-17','Drills · pull (edited)');
  await A.page.evaluate(()=>Plan.show()); await W(600);
  ok(/edited/.test(await A.page.textContent('#plan-body')) && await A.page.isVisible('.pl-block.done'), 'rewritten plan keeps the tick');

  // offline tick then back online
  sb.offline=true;
  await A.page.evaluate(()=>Plan.toggle('2026-12-17','e1')); await W(500);
  ok(!sb.rows('plan_days').find(r=>r.date==='2026-12-17').ticks.e1, 'offline tick not on server yet');
  ok(await A.page.evaluate(()=>!!(DB.get('plan_pending')||{})['2026-12-17']), 'offline tick kept as pending');
  sb.offline=false;
  await A.page.evaluate(()=>Plan.show()); await W(600);
  const row2=sb.rows('plan_days').find(r=>r.date==='2026-12-17');
  ok(row2.ticks.e1===true && row2.ticks.m1===true, 'pending tick pushed on next load');
  ok((await A.page.$$('.pl-block.done')).length===2, 'server copy does not undo a local tick');

  // video in app
  await A.page.locator('.pl-item').first().click(); await W(300);
  ok(await A.page.isVisible('#idea-watch-backdrop iframe[src*="youtube.com/embed/abcdefghijk"]'), 'video plays inside the app');
  await A.page.evaluate(()=>closeIdeaWatch());

  // skill chip → stage sheet → status
  await A.page.click('.pl-skill >> text=Hand balancing · B2 Crow'); await W(300);
  const sheet=await A.page.textContent('#plan-sheet-body');
  ok(/Crow/.test(sheet) && /30 s/.test(sheet), 'chip opens its stage: name and pass test');
  ok(/In the plan/.test(sheet), 'stage lists the days that train it');
  await A.page.screenshot({path:out+'/plan-stage.png',fullPage:true});
  await A.page.click('#plan-sheet-body .pl-sh-status >> text=practising'); await W(500);
  const st=sb.rows('overrides').find(r=>r.store_key==='skill_status');
  if(!st) console.log(sb.log.slice(-8));
  ok(st && st.data['handbalance.B2']==='practising', 'status saved to overrides.skill_status');
  await A.page.evaluate(()=>Plan.openTrees()); await W(200);
  ok((await A.page.$$('.pl-tree')).length===8, 'skill trees list all 8 trees');
  await A.page.screenshot({path:out+'/plan-trees.png',fullPage:true});
  await A.page.evaluate(()=>Plan.closeSheet());

  // next day + empty day
  await A.page.click('.pl-nav[aria-label="Next day"]'); await W(200);
  ok(/Crawls/.test(await A.page.textContent('#plan-body')), 'next day');
  await A.page.click('.pl-nav[aria-label="Next day"]'); await W(200);
  ok(/No plan for this day/.test(await A.page.textContent('#plan-body')), 'empty day says so');

  ok(!(A.page._errors||[]).length, 'no page errors '+(A.page._errors||[]).join(' | '));
  await browser.close();
  console.log(fails? fails+' FAILED':'ALL PASS'); process.exit(fails?1:0);
})();
