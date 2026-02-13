const { test, expect } = require('@playwright/test');
const SponsorsPage = require('../../pages/Sponsors_Module');

/*test('Open Sponsors page', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickConnectWithUs();

  await expect(page).toHaveURL(
    'https://sponsor.decentrialz.com/in/faster-pre-screening'
  );
});

test('CTA buttons work in both sections', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();

 // Section 1
  await sponsorsPage.clickRequestDemoInSection(
    'Accelerate Clinical Trial Recruitment'
  );

  await sponsorsPage.downloadCapabilityDeckInSection(
    'Accelerate Clinical Trial Recruitment'
  );

  // Section 2
  await sponsorsPage.clickRequestDemoInSection(
    'Let us help you make early recruitment easier to manage.'
  );

  await sponsorsPage.downloadCapabilityDeckInSection(
    'Let us help you make early recruitment easier to manage.'
  );
});

test('Efficiency tabs switch correctly', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickEfficiencyTabsAndValidate();
});

test('lets connect btn', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickLetsConnect();
});
test('Open FAQs one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.openEachFaqOneByOne();
});
test('header navigation', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickEachSectionAndVerifyScroll();
});
test('Click all social media icons one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickSocialIconsOneByOne();
});*/
test('Footer links auto-scroll using badge validation', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.clickFooterLinksAndVerifyScroll();
});
/*test('check mobile number', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev2();
  await sponsorsPage.verifyPhoneNumber('+91 81254 36964');
});*/