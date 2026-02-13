const { test, expect } = require('@playwright/test');
const TrialsPage = require('../../pages/Filters/TrialsPage');
const FilterPage = require('../../pages/Filters/FilterPage');


test.describe('Advanced Filters', () => {

  let trialsPage;
  let filterPage;

  test.beforeEach(async ({ page }) => {
    trialsPage = new TrialsPage(page);
    filterPage = new FilterPage(page);

    await trialsPage.openConditionPage();
    await trialsPage.clickAdvancedFilters();
  });
//healthy volunteer filter check on the each trail
test('Verify Healthy Volunteer = Yes filter works', async ({ page }) => {

  // Select Healthy Volunteer = Yes
  await filterPage.selectHealthyVolunteerYes();

  // Click Apply
  await filterPage.clickApply();

  // Wait for updated results
  await trialsPage.waitForTrialsToLoad();

  const trialCount = await trialsPage.getTrialCount();
  console.log('Filtered Trial Count:', trialCount);

  const trialsToCheck = Math.min(10, trialCount);

  for (let i = 0; i < trialsToCheck; i++) {
    await trialsPage.verifyHealthyVolunteerBadgeInCard(i);
    console.log(`Trial ${i + 1} contains Healthy Volunteer badge`);
  }
});



});
