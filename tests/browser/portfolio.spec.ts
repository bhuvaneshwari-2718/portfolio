import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {test,expect} from '@playwright/test'

test('all primary routes and project cases render directly',async({page})=>{
  const routes = [
    ['/','Engineering'],['/about','The engineer'],['/skills','My tech stack'],['/projects','Projects that solve'],
    ['/experience','My journey'],['/playground','API Guardian'],['/resume','Resume'],['/contact','Let’s build something together'],
    ['/projects/fulvoryn','Fulvoryn'],['/projects/retriova','Retriova'],['/projects/ai-rep','AI-REP'],['/projects/anantivo-studio','Anantivo Studio'],['/projects/consequenceai','ConsequenceAI'],
  ]
  for(const [route,heading] of routes){
    await page.goto(route)
    await expect(page.getByRole('heading',{level:1})).toContainText(heading)
    await expect(page).toHaveTitle(/Bhuvaneshwari/)
  }
  await page.goto('/projects')
  await page.getByRole('button',{name:'AI / ML',exact:true}).click()
  await expect(page.getByRole('heading',{name:'Retriova'})).toHaveCount(0)
  await page.getByRole('link',{name:/AI-REP/}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('AI-REP')
})

test('mode persists across routes and the SVG core opens a selected module',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/skills')
  await page.getByRole('button',{name:'Explore',exact:true}).click()
  await expect(page).toHaveURL(/\/skills$/)
  await page.reload()
  await expect(page.getByRole('button',{name:'Explore',exact:true})).toHaveAttribute('aria-pressed','true')
  await page.getByRole('link',{name:'Core',exact:true}).click()
  await expect(page.locator('svg.core-fallback')).toBeVisible()
  await page.getByRole('button',{name:/Project Systems/}).click()
  await page.getByRole('button',{name:'Zoom in'}).click()
  await page.getByRole('button',{name:'Rotate core'}).click()
  await page.getByRole('link',{name:'Open module'}).click()
  await expect(page).toHaveURL(/\/projects$/)
  await page.getByRole('button',{name:'Recruiter',exact:true}).click()
  await expect(page).toHaveURL(/\/projects$/)
})

test('API Guardian compares response loss and retry behavior',async({page})=>{
  await page.goto('/playground')
  const retry=page.getByRole('button',{name:'Retry Request'})
  await expect(retry).toBeDisabled()
  await page.getByText('Simulate response loss').click()
  await page.getByRole('button',{name:'Send Request'}).click()
  await expect(page.getByRole('log')).toContainText('Response lost.')
  await retry.click()
  await expect(page.getByRole('log')).toContainText('Existing order ORD-1001')
  await page.getByRole('button',{name:'Unsafe API',exact:true}).click()
  await page.getByRole('button',{name:'Send Request'}).click()
  await retry.click()
  await expect(page.getByRole('log')).toContainText('duplicate')
  await page.getByRole('button',{name:'Reset',exact:true}).click()
  await expect(retry).toBeDisabled()
})

test('keyboard palette, terminal history and preferences',async({page})=>{
  await page.goto('/')
  await page.getByRole('heading',{level:1}).waitFor()
  await page.keyboard.press('Control+k')
  const palette=page.getByRole('combobox')
  await expect(palette).toBeFocused()
  await palette.fill('PostgreSQL')
  await palette.press('Enter')
  await expect(page).toHaveURL(/tech=PostgreSQL/)
  await page.getByRole('button',{name:'Developer terminal',exact:true}).click()
  const command=page.getByRole('textbox',{name:'Terminal command'})
  await command.fill('fulvoryn')
  await command.press('Enter')
  await expect(page.getByRole('log').getByRole('link')).toHaveAttribute('href','/projects/fulvoryn')
  await command.fill('education')
  await command.press('Enter')
  await expect(page.getByRole('log')).toContainText('Sathyabama')
  await command.press('ArrowUp')
  await expect(command).toHaveValue('education')
  await page.getByRole('button',{name:'clear',exact:true}).click()
  await expect(page.getByRole('log')).not.toContainText('Sathyabama')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('button',{name:'Preferences'}).click()
  await page.getByRole('dialog').getByText('Reduced motion',{exact:true}).click()
  await expect(page.locator('.site')).toHaveAttribute('data-reduced','true')
})

test('mobile navigation, verified contact links and email copy',async({page,context})=>{
  await page.setViewportSize({width:390,height:844})
  await context.grantPermissions(['clipboard-read','clipboard-write'])
  await page.goto('/')
  await page.getByRole('button',{name:'Open navigation'}).click()
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Contact'}).click()
  await expect(page.getByRole('heading',{level:1})).toContainText('Let’s build')
  await expect(page.getByRole('link',{name:'LinkedIn',exact:true})).toHaveAttribute('href','https://linkedin.com/in/bhuvaneshwari-m-webdeveloper')
  await expect(page.getByRole('link',{name:'GitHub',exact:true})).toHaveAttribute('href','https://github.com/bhuvaneshwari-2718')
  await page.getByRole('button',{name:'Copy email'}).click()
  await expect(page.getByRole('status')).toContainText('Email address copied')
  await expect(page.getByRole('button',{name:'Compose email'})).toBeEnabled()
  for(const width of [320,390,768,1024,1440]){
    await page.setViewportSize({width,height:850})
    await page.goto('/')
    await expect(page.getByRole('heading',{level:1})).toContainText('Engineering')
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
  await page.setViewportSize({width:320,height:850})
  await page.goto('/projects/consequenceai')
  await expect(page.getByRole('heading',{level:1})).toHaveText('ConsequenceAI')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('WebGL core loads with available acceleration and switches destinations',async({page})=>{
  await page.setViewportSize({width:1400,height:900})
  await page.goto('/')
  const webgl = await page.evaluate(()=>Boolean(document.createElement('canvas').getContext('webgl2')))
  test.skip(!webgl,'The browser has no WebGL2 renderer')
  await page.getByRole('button',{name:'Explore',exact:true}).click()
  await expect(page.locator('.scene canvas')).toBeVisible()
  await expect(page.locator('.core-marker')).toHaveCount(4)
  await page.getByRole('button',{name:/Career Journey/}).click()
  await expect(page.getByRole('heading',{name:'Career Journey'})).toBeVisible()
  await page.getByRole('button',{name:'Rotate core'}).click()
  await expect(page.locator('.scene canvas')).toBeVisible()
  await page.getByRole('link',{name:'Open module'}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('My journey.')
})

test('the public resume loads and downloads as a PDF', async ({page, request}) => {
  const pdf = readFileSync('public/resume.pdf')
  const url = '/resume.pdf?v='+createHash('sha256').update(pdf).digest('hex').slice(0,12)
  const response = await request.get(url)
  expect((await response.body()).equals(pdf)).toBe(true)
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  await page.goto('/resume')
  await expect(page.getByTitle('Resume PDF preview')).toHaveAttribute('src', url+'#toolbar=0&navpanes=0&view=FitH')
  await expect(page.getByRole('link', {name:'Open PDF'})).toHaveAttribute('href', url)
  const popup = page.waitForEvent('popup')
  await page.getByRole('link',{name:'Open PDF'}).click()
  await (await popup).waitForURL('**'+url)
  const download = page.waitForEvent('download')
  await page.getByRole('link', {name:'Download PDF'}).click()
  expect(readFileSync(await (await download).path()).equals(pdf)).toBe(true)
  expect((await download).suggestedFilename()).toBe('resume.pdf')
})

test('project case studies show genuine screenshots and link the verified repositories', async ({page}) => {
  const projects = [
    ['fulvoryn','Fulvoryn',6], ['retriova','Retriova',2], ['ai-rep','AI-REP',1],
    ['anantivo-studio','anantivo-portfolio',2], ['consequenceai','ConsequenceAI',2],
  ] as const
  await page.goto('/projects')
  await expect(page.locator('.listing .project-card').first()).toContainText('FLAGSHIP PROJECT')
  await expect(page.locator('.demo-cover')).toHaveAttribute('href','https://bhuvaneshwari-2718.github.io/Fulvoryn/')
  await expect(page.locator('.listing h3')).toHaveText(['Fulvoryn','Retriova','AI-REP','ConsequenceAI','Anantivo Studio'])
  for (const [slug, repository, screenshotCount] of projects) {
    await page.goto('/projects/'+slug)
    await expect(page.getByRole('link',{name:'View on GitHub'})).toHaveAttribute('href','https://github.com/bhuvaneshwari-2718/'+repository)
    const screenshots=page.getByRole('region',{name:'Application screenshots'}).getByRole('img')
    await expect(screenshots).toHaveCount(screenshotCount)
    for (const screenshot of await screenshots.all()) {
      await screenshot.scrollIntoViewIfNeeded()
      await expect.poll(()=>screenshot.evaluate((image:HTMLImageElement)=>image.naturalWidth)).toBeGreaterThan(0)
    }
  }
})

test('featured demos and retry simulation stay with their projects', async ({page})=>{
  await page.goto('/projects/fulvoryn')
  const demo='https://bhuvaneshwari-2718.github.io/Fulvoryn/'
  await expect(page.getByRole('link',{name:/Watch Demo/})).toHaveAttribute('href',demo)
  await expect(page.locator('.walkthrough a')).toHaveAttribute('href',demo)
  await page.goto('/projects/retriova')
  await expect(page.getByRole('link',{name:/Watch Demo/})).toHaveAttribute('href','https://github.com/bhuvaneshwari-2718/Retriova/blob/main/docs/demo/retriova-demo.mp4')
  await expect(page.getByRole('link',{name:/Try the retry simulation/})).toHaveAttribute('href','/playground')
})
