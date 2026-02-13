const { expect } = require('@playwright/test');

class TrialsPage {
  constructor(page) {
    this.page = page;

    this.advancedFiltersBtn = page.getByRole('button', { name: 'Advanced Filters' });
    this.trialCards = page.locator('h3.trail_title');
  }

  async openConditionPage() {
    await this.page.goto(
      'https://dev.decentrialz.com/clinical-trials/condition/advanced-imaging-techniques',
      { waitUntil: 'networkidle' }
    );
  }

  async clickAdvancedFilters() {
    await expect(this.advancedFiltersBtn).toBeVisible();
    await this.advancedFiltersBtn.click();
  }

  async waitForTrialsToLoad() {
    await expect(this.trialCards.first()).toBeVisible({ timeout: 10000 });
  }

  async getTrialCount() {
    return await this.trialCards.count();
  }

 async verifyHealthyVolunteerBadgeInCard(index) {

  const card = this.trialCards.nth(index)
    .locator('xpath=ancestor::div[contains(@class,"rounded")]');

  const badge = card.locator(
    "//p[contains(@class,'text-sm') and normalize-space()='Healthy Volunteer']"
  );

  await expect(badge).toBeVisible();
}

}

module.exports = TrialsPage;
