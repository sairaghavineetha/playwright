const { test, expect } = require('@playwright/test');
const SponsorsPage = require('../../pages/Sponsors_Module');

test('Open Sponsors page', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();
  await sponsorsPage.letsconnectv3();

  await expect(page).toHaveURL(
    'https://sponsor.decentrialz.com/us/qualified-referrals'
  );
});

test('Let’s Connect and Download CTA in both sections', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();

  // Section 1
  await sponsorsPage.clickLetsConnectInSection(
    'Patient Recruitment Partner'
  );

  await sponsorsPage.downloadCapabilityDeckInSection(
    'Patient Recruitment Partner'
  );

  // Section 2
  await sponsorsPage.clickLetsConnectInSection(
    'Start With a More Structured Pre-Screening Process'
  );

  await sponsorsPage.downloadCapabilityDeckInSection(
    'Start With a More Structured Pre-Screening Process'
  );
});
test('header navigation', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3();
  await sponsorsPage.clickEachSectionAndVerifyScroll();
});
test('Click all social media icons one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();
  await sponsorsPage.clickSocialIconsOneByOne();
});
test('Open FAQs one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();
  await sponsorsPage.openEachFaqOneByOne();
});
test('Footer links auto-scroll using badge validation', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();
  await sponsorsPage.clickFooterLinksAndVerifyScroll();
});
test('check mobile number', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev3_us();
  await sponsorsPage.verifyPhoneNumber('+1 877 705 1914');
});