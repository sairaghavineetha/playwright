const { test, expect } = require('@playwright/test');
const SponsorsPage = require('../../pages/Sponsors_Module');

test('Mobile hamburger navigation scroll validationv1', async ({ page }) => {
  await page.goto('https://sponsor.decentrialz.com/us/ai-matched-participants');
  const sponsorsPage = new SponsorsPage(page);
  await sponsorsPage.clickMobileNavLinksOneByOnelive();
   //await sponsorsPage.clickFAQsOneByOnelivemobile();
   //await sponsorsPage.clickAllDropdownChevronsOneByOnemobile();
   //await sponsorsPage.clickSocialIconsUnderLastChevronOneByOnemobile();
   //await sponsorsPage.clickCarouselOneByOnemobile();
   //await sponsorsPage.clickLetsConnectButtonsOneByOnemobile()
});
