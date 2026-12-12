const { test, expect } = require('@playwright/test');

// Check the final canonical again after directory data loads. Generic metadata
// from the parent route used to replace several page-specific titles and URLs.
for (const width of [390,1280]) {
  test(`published discovery links keep their own pages at ${width}px`, async ({page,baseURL})=>{
    const origin = new URL(baseURL).origin;
    await page.setViewportSize({width,height:844});
    await page.route('**/*', req => new URL(req.request().url()).origin === origin
      ? req.continue() : req.abort());
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for (const [route,pattern] of [
      ['/beginner-guide',/beginner/i],
      ['/lists',/ranking|lists/i],
      ['/gear-by-budget',/Lars Ulrich/],
      ['/compare/zildjian-vs-sabian',/Metal-Specific Performance/],
      ['/drummers/lars-ulrich/endorsements',/Tama/],
      ['/gear/drums',/Tama/],
      ['/bands',/metallica/i],
      ['/brands/tama',/Tama/],
      ['/genre/thrash',/Lars Ulrich/],
      ['/birthdays',/Upcoming Birthdays/],
      ['/battles/lars-ulrich-vs-dave-lombardo',/Dave Lombardo/],
    ]) {
      await page.goto(route+'?ci_test=true',{waitUntil:'domcontentloaded'});
      await expect(page.locator('body')).toContainText(pattern);
      await expect(page.locator('body')).not.toContainText(/(?:December|January|February|March|April|May|June|July|August|September|October|November) undefined|Genre Not Found|Brand Not Found/);
      if (route === '/gear-by-budget') {
        await page.getByLabel('Search by drummer or band').fill('Metallica');
        await expect(page.getByText('Lars Ulrich', {exact:true})).toBeVisible();
        await page.getByRole('button', {name:'Up to $6,000'}).click();
        await expect(page.getByText('Lars Ulrich', {exact:true})).toHaveCount(0);
        await page.getByRole('button', {name:'All kits'}).click();
        await expect(page.getByText('Lars Ulrich', {exact:true})).toBeVisible();
      }
      if (route.startsWith('/battles/')) {
        // A returning voter sees results instead of the two buttons.
        await expect(page.getByText('Lars Ulrich', {exact:true})).toBeVisible();
      }
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://metalforge.io'+route);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}
