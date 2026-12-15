import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {chromium} from 'playwright-core'

const origin = readFileSync('origin.txt','utf8').trim()
const browser = await chromium.launch({channel:'chrome'})
try {
  for (const [path,width,height] of [['/',360,800],['/en/',1440,900]]) {
    const page = await browser.newPage({viewport:{width,height}, isMobile:width<600, hasTouch:width<600})
    const errors = []
    page.on('pageerror', e=>errors.push(e.message))
    page.setDefaultTimeout(12000)
    const response = await page.goto(origin+path)
    assert.equal(response.status(),200)
    assert.equal(await page.locator('.offer a').getAttribute('href'),'https://santiagoserio.gumroad.com/l/3d-printing-profit-tracker')
    await page.locator('.offer summary').click()
    await page.locator('.offer img').scrollIntoViewIfNeeded()
    await page.waitForFunction(()=>document.querySelector('.offer img').naturalWidth === 1440)
    await page.locator('.offer summary').click()
    await page.waitForSelector('#result')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true)
    for (const item of await page.locator('details summary').all()) await item.click()
    const job = [50,20,2,4,100,0.25,0.6,10,30,10,1,6,30]
    const fields = page.locator('#job input')
    for(const [i,value] of job.entries()) await fields.nth(i).fill(String(value))
    const price = path==='/'?'25,00':'25.00'
    assert.equal(await page.textContent('#sum'),price)
    await page.click('#save')
    await fields.last().fill('99')
    assert.ok(await page.isVisible('#error'))
    await page.reload()
    await page.click('#load')
    assert.equal(await page.textContent('#sum'),price)
    await page.context().grantPermissions(['clipboard-read','clipboard-write'],{origin})
    await page.click('#copy')
    await page.waitForFunction(()=>document.querySelector('#status').textContent.length>0)
    assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('Total USD '+price))
    assert.ok(!(await page.evaluate(()=>navigator.clipboard.readText())).includes('://'))
    await page.emulateMedia({media:'print'})
    assert.ok(await page.isVisible('#sum'))
    assert.ok(await page.isHidden('form') && await page.isHidden('.line'))
    assert.ok((await page.pdf()).length>1000)
    assert.deepEqual(errors,[])
    console.log('Chrome OK',path,width,height,'quote, validation, storage, clipboard, PDF')
    await page.close()
  }
} finally {
  await browser.close()
}
