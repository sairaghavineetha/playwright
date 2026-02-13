const { test, expect } = require('@playwright/test');
const SponsorsPage = require('../../pages/Sponsors_Module');

test('Open Sponsors page', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();
  await sponsorsPage.openandclosebtn1();
 // await sponsorsPage.scrollToTop();
  
  

  await expect(page).toHaveURL(
    'https://sponsor.decentrialz.com/us/patient-recruitment'
  );
});


test('Open FAQs one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();
  await sponsorsPage.openEachFaqOneByOne();
});

test('CTA buttons work in both sections', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();

  // Section 1
  await sponsorsPage.clickRequestDemoInSectionv1(
    'Patient Recruitment Partner for'
  );

  await sponsorsPage.downloadCapabilityDeckInSectionv1(
    'Patient Recruitment Partner for'
  );

  // Section 2
  await sponsorsPage.clickRequestDemoInSectionv1(
    'Let us help you make early recruitment easier to manage.'
  );

  await sponsorsPage.downloadCapabilityDeckInSectionv1(
    'Let us help you make early recruitment easier to manage.'
  );
});
test('Click all social media icons one by one', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();
  await sponsorsPage.clickSocialIconsOneByOne();
});

test('header navigation', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();
  await sponsorsPage.clickEachSectionAndVerifyScroll();
});

test('check mobile number', async ({ page }) => {
  const sponsorsPage = new SponsorsPage(page);

  await sponsorsPage.openSponsorsPagev1_us();
  await sponsorsPage.verifyPhoneNumber('+1 877 705 1914');
});