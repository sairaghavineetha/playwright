const { expect } = require('@playwright/test');

class FilterPage {
  constructor(page) {
    this.page = page;

    // Healthy Volunteer expandable section
    this.healthyVolunteerSection = page.locator(
  "//div[contains(@class,'cursor-pointer') and normalize-space()='Healthy Volunteer']"
);

    // YES checkbox under Healthy Volunteer
    this.healthyVolunteerYes = page.locator('label', {
      hasText: 'Yes'
    }).locator('input[type="checkbox"]');

    this.applyBtn = page.getByRole('button', { name: 'Apply' });
  }

  async selectHealthyVolunteerYes() {

  // Scroll first
  await this.healthyVolunteerSection.scrollIntoViewIfNeeded();

  // Click Healthy Volunteer tab
  await this.healthyVolunteerSection.click();

  // Wait for Yes checkbox to appear
  await this.healthyVolunteerYes.waitFor({ state: 'visible' });

  // Scroll to Yes
  await this.healthyVolunteerYes.scrollIntoViewIfNeeded();

  // Check Yes
  await this.healthyVolunteerYes.check();
}

  async clickApply() {
    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.applyBtn.click()
    ]);
  }
}

module.exports = FilterPage;
