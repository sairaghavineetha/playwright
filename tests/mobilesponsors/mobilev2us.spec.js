const { test, expect } = require('@playwright/test');
const SponsorsPage = require('../../pages/Sponsors_Module');

test('Mobile hamburger navigation scroll validation', async ({ page }) => {
  await page.goto('https://sponsor.decentrialz.com/us/faster-pre-screening');
  const sponsorsPage = new SponsorsPage(page);
  await sponsorsPage.clickMobileNavLinksOneByOne(page);
  //await sponsorsPage.validateWithWithoutTabsformobile();
   //await sponsorsPage.clickAllDownloadCapabilityDeckButtonsmobile();
  // await sponsorsPage.clickAllSwiperPaginationsOneByOneMobile();
  //await sponsorsPage.expandAllFaqsOneByOnemobile();
  //await sponsorsPage.clickAllDropdownChevronsOneByOnemobile();
  // await sponsorsPage.clickSocialIconsUnderLastChevronOneByOnemobile();
  // await sponsorsPage.openAndCloseRequestDemoModal();
  // await sponsorsPage.verifyCallNowCTAPhoneNumber('+18777051914');
});

