#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const {chromium}=await import(process.env.QA_PLAYWRIGHT?pathToFileURL(process.env.QA_PLAYWRIGHT).href:'playwright')
const origin=(process.env.QA_ORIGIN||'http://127.0.0.1:4173').replace(/\/$/,'')
const dir=path.resolve(process.env.QA_ARTIFACT_DIR||'docs/media-intake/profile-entry-qa')
fs.mkdirSync(dir,{recursive:true})
const report={samples:[],passed:false,limitations:['Chromium; verify Safari separately']}
const browser=await chromium.launch({headless:true})
try{
 for(const prefix of ['', '/portfolio'])for(const lang of ['zh','en'])for(const width of [375,768,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'})
  await context.addInitScript(l=>localStorage.setItem('portfolio-lang',l),lang)
  const page=await context.newPage();page.setDefaultTimeout(20000)
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const res=await page.goto(origin+prefix+'/#/profile',{waitUntil:'domcontentloaded'});assert.equal(res.status(),200)
  await page.waitForFunction(()=>location.hash==='#/'||location.hash==='')
  await page.locator('#about').waitFor()
  assert.equal(await page.locator('.profile-editorial-page').count(),0)
  assert.equal(await page.locator('a[href$="/profile"]').count(),0)
  assert.match(await page.locator('#about').innerText(),lang==='zh'?/VIRTURA.*联合发起人/:/co-founder of VIRTURA/i)
  assert.ok(await page.locator('#artist-links a[href]').count()>=8)
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(dir,(prefix?'compat':'root')+'-'+lang+'-'+width+'.png'),fullPage:true,animations:'disabled'})
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false)
  assert.deepEqual(errors,[])
  report.samples.push({prefix,lang,width,redirect:page.url(),passed:true})
  await context.close()
 }
 report.passed=true
}finally{await browser.close();fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(report,null,2)+'\n')}
