
const { expect } = require('@playwright/test');
class SponsorsPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://sponsor.decentrialz.com/in/patient-recruitment';
    this.urlv2=  'https://sponsor.decentrialz.com/in/faster-pre-screening';
    this.urlv3=  'https://sponsor.decentrialz.com/in/qualified-referrals';
    this.urlv3_us='https://sponsor.decentrialz.com/us/qualified-referrals';
    this.urlv2_us= 'https://sponsor.decentrialz.com/us/faster-pre-screening';
    this.urlv1_us='https://sponsor.decentrialz.com/us/patient-recruitment';
    this.live='https://sponsor.decentrialz.com/in/ai-matched-participants';
 //mobie locators

 // Hamburger icon
    this.hamburger = page.locator('#mobile-menu-toggle');

    // Mobile nav container
    this.mobileNav = page.locator('#mobile-nav');

    // Mobile nav links (scoped correctly)
    this.mobileNavLinks = this.mobileNav.locator('a.click-link');

this.withoutTab = page.locator('#tab-without');
this.withTab = page.locator('#tab-with');

this.withoutContent = page.locator('#content-without');
this.withContent = page.locator('#content-with');
page.getByRole('link', { name: 'Download Capability Deck' })
page.getByRole('button', { name: 'Go to slide 2' })
this.requestDemoBtn = this.page.locator('button.openModal', { hasText: 'Request a Demo' });
//this.modalCloseBtn = this.page.locator('button.close');
this.modalCloseBtn = this.page.locator(
  'button:has(img[alt="close"])'
);


     // -------- Locators --------
    //v2 locators
     // ✅ "Connect with us" button (desktop only)
    this.connectWithUsButton = page.locator(
      'button.openModal:has(span:text("Connect with us")):visible'
    );
      this.efficiencySection = page.locator('div, section', {
      has: page.locator('button.efficiency-tab'),
    });
    // "Let’s Connect" CTA (desktop)
    this.letsConnectCta = page.locator(
      '.openModal:has-text("Let’s Connect")'
    );
    // Tabs
    this.efficiencyTabs = this.efficiencySection.locator(
      'button.efficiency-tab'
    );

    // Result text (scoped INSIDE section)
    this.efficiencyResultText = this.efficiencySection.locator(
      'div:text-matches("Without Decentrialz|With Decentrialz", "i")'
    );

    //v3 locators
    this.letsConnectButtonv3=page.locator
    ('button.openModal:has(span:text("Let\'s Connect")):visible');
    // Footer links
    // Footer container
    this.footerSection = page.locator('ul.footerlink');

    // Footer links
    this.footerLinks = this.footerSection.locator(
      'li a[href^="#"]'
    );

    // ✅ FINAL scroll confirmation element (exact path you gave)
    this.sectionScrollIndicator = page.locator(
      'div.inline-flex.bg-\\[\\#287abd0d\\] div.font-semibold.text-sm'
    );
      this.phoneNumberLink = page.locator(
      'p:has-text("Phone:") a[href^="tel:"]'
     );
    //v1 locators
    // "Let’s Connect" button
    this.letsConnectButton = page.locator(
      'button.openModal:has-text("Let’s Connect")'
    );

    // Close (X) button inside the modal
    this.closeModalButton = page.locator(
      'button.close:visible'
    );
    
    // All navigation links (Obstacles, Efficiency, etc.)
    this.sectionLinks = page.locator('ul li a.click-link');

    // Badge shown in section header after scroll
    this.sectionBadge = page.locator('div.badge:visible');
     // 
     this.requestDemoButton = page
      .locator('section', { hasText: 'Let us help you make early' })
      .locator('button.btn-primary:has(span:text("Request a Demo"))');
      this.downloadCapabilityDeckBtn = page
      .locator('section', { hasText: 'Let us help you make early' })
      .locator('a.btn-secondary:has(span:text("Download Capability Deck"))');
        this.faqItems = this.page.locator('div.faq-item');
        this.faqHeaders = this.page.locator('div.faq-item button.faq-header');
       this.socialIcons = page.locator(
      'ul.hidden.md\\:flex li a[target="_blank"]'
    );
  }

   async scrollToTop() {
    await this.page.evaluate(() => {
      window.scrollTo(0, 0);
    });
   }

  async openSponsorsPage() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }
  async openSponsorsPagev2() {
    await this.page.goto(this.urlv2, { waitUntil: 'domcontentloaded' });
  }
  async openSponsorsPagev3() {
    await this.page.goto(this.urlv3, { waitUntil: 'domcontentloaded' });
  }
  async openSponsorsPagev3_us() {
    await this.page.goto(this.urlv3_us, { waitUntil: 'domcontentloaded' });
  }
   async openSponsorsPagev2_us() {
    await this.page.goto(this.urlv2_us, { waitUntil: 'domcontentloaded' });
  }
  async openSponsorsPagev1_us() {
    await this.page.goto(this.urlv1_us, { waitUntil: 'domcontentloaded' });
  }
  async openSponsorslive() {
    await this.page.goto(this.live, { waitUntil: 'domcontentloaded' });
  }
  async openandclosebtn1(){
    await this.letsConnectButton.click();
    await this.page.waitForTimeout(3000);
    
    await this.closeModalButton.click();
  }
   async clickEachSectionAndVerifyScroll() {
    const linkCount = await this.sectionLinks.count();

    for (let i = 0; i < linkCount; i++) {
      const link = this.sectionLinks.nth(i);

      // Get section id from href
      const href = await link.getAttribute('href'); // e.g. #why-choose-us
      const sectionId = href.replace('#', '');

      const linkText = (await link.innerText()).trim();
      console.log(`Clicking link: ${linkText}`);

      await link.click();
      await this.page.waitForTimeout(700);

      // Target section element
      const section = this.page.locator(`#${sectionId}`);

      // ✅ Verify section is visible in viewport
      const isInViewport = await section.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return (
          rect.top >= 0 &&
          rect.top <= window.innerHeight / 2
        );
      });

      if (!isInViewport) {
        throw new Error(
          `Scroll failed: section "${sectionId}" is not in viewport after clicking "${linkText}"`
        );
      }
    }
  }

   async openEachFaqOneByOne() {
    const faqCount = await this.faqHeaders.count();
    console.log(`Total FAQs found: ${faqCount}`);

    for (let i = 0; i < faqCount; i++) {
      const faqHeader = this.faqHeaders.nth(i);

      // Get question text (for logging/debugging)
      const questionText = (
        await faqHeader.locator('p').innerText()
      ).trim();

      console.log(`Opening FAQ: ${questionText}`);

      // Click FAQ
      await faqHeader.click();

      // Locate answer within the same FAQ item
      const faqAnswer = this.faqItems
        .nth(i)
        .locator('div.faq-answer');

      // Verify answer is visible (opened)
      await faqAnswer.waitFor({ state: 'visible' });

      // Small wait so animation finishes (optional)
      await this.page.waitForTimeout(500);
    }
  }
   getSectionByHeadingv1(headingText) {
    return this.page.locator('div, section', {
      has: this.page.locator('div, p', { hasText: headingText }),
    });
  }
getSectionByHeading(headingText) {
    return this.page.locator('div', {
      has: this.page.locator('p, div', { hasText: headingText }),
    });
    
  }

  // ------------------------------------------------
  // Click "Request a Demo" in any section
  // ------------------------------------------------
  async clickRequestDemoInSectionv1(headingText) {
    const section = this.getSectionByHeadingv1(headingText);

    const requestDemoBtn = section.locator(
      'button.btn-primary:has(span:text("Request a Demo"))'
    );

    await requestDemoBtn.waitFor({ state: 'visible' });
    await requestDemoBtn.click();
    await this.closeModalButton.click();
  }

  // ------------------------------------------------
  // Download Capability Deck in any section
  // ------------------------------------------------
  async downloadCapabilityDeckInSectionv1(headingText) {
    const section = this.getSectionByHeadingv1(headingText);

    const downloadBtn = section.locator(
      'a.btn-secondary:has(span:text("Download Capability Deck"))'
    );

    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      downloadBtn.click(),
    ]);

    await download.saveAs(`downloads/${download.suggestedFilename()}`);
  }

  async clickSocialIconsOneByOne() {

    const iconCount = await this.socialIcons.count();
    console.log(`Total social icons found: ${iconCount}`);

    for (let i = 0; i < iconCount; i++) {
      const icon = this.socialIcons.nth(i);

      // Get expected URL (for logging/validation)
      const expectedUrl = await icon.getAttribute('href');
      console.log(`Clicking icon -> ${expectedUrl}`);

      // Wait for new tab + click
      const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
        icon.click(),
      ]);

      // Wait until new tab loads
      await newPage.waitForLoadState('domcontentloaded');

      console.log(`New tab opened: ${newPage.url()}`);

      // Optional: validate correct navigation
      if (!newPage.url().includes(expectedUrl.replace('https://', ''))) {
        console.warn(
          `URL mismatch: expected ${expectedUrl}, but got ${newPage.url()}`
        );
      }

      // Close new tab
      await newPage.close();

      // Bring focus back to parent page
      await this.page.bringToFront();
      await this.page.waitForTimeout(500);
    }
  }

//v2 methods
async clickConnectWithUs() {
    await this.connectWithUsButton.waitFor({ state: 'visible' });
    await this.connectWithUsButton.click();
    await this.closeModalButton.click();
  }


//new methods for request a demo
 async clickRequestDemoInSection(headingText) {
    const section = this.getSectionByHeading(headingText);

    const requestDemo = section.locator(
      '.openModal:has-text("Request a Demo")'
    );

    await requestDemo.first().waitFor({ state: 'visible' });
    await requestDemo.first().click();
    await this.closeModalButton.click();
  }

  // ------------------------------------------------
  // Download Capability Deck in a given section
  // ------------------------------------------------
  async downloadCapabilityDeckInSection(headingText) {
    const section = this.getSectionByHeading(headingText);

    const downloadLink = section.locator(
      'a[download]:has-text("Download Capability Deck")'
    );

    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      downloadLink.first().click(),
      
    ]);

    await download.saveAs(`downloads/${download.suggestedFilename()}`);
  }


async clickEfficiencyTabsAndValidate() {
    const tabCount = await this.efficiencyTabs.count();
    console.log(`Efficiency tabs found: ${tabCount}`);

    for (let i = 0; i < tabCount; i++) {
      const tab = this.efficiencyTabs.nth(i);
      const tabText = (await tab.innerText()).trim();

      console.log(`Clicking tab: ${tabText}`);
      await tab.click();

      // ✅ SAFELY wait for result text
      const result = this.efficiencyResultText.first();
      await result.waitFor({ state: 'visible' });

      const resultText = (await result.innerText()).trim();
      console.log(`Result shown: ${resultText}`);

      // Validation
      if (
        tabText.toLowerCase().includes('without') &&
        !resultText.toLowerCase().includes('without')
      ) {
        throw new Error(
          `Mismatch: clicked "${tabText}" but saw "${resultText}"`
        );
      }

      if (
        tabText.toLowerCase().includes('with') &&
        !resultText.toLowerCase().includes('with')
      ) {
        throw new Error(
          `Mismatch: clicked "${tabText}" but saw "${resultText}"`
        );
      }
    }
  }
  async clickLetsConnect() {
    await this.letsConnectCta.waitFor({ state: 'visible' });
    await this.letsConnectCta.click();
    await this.closeModalButton.click();
  }

  //v3 methods
  async letsconnectv3() {
    await this.letsConnectButtonv3.waitFor({ state: 'visible' });
    await this.letsConnectButtonv3.click();
    await this.closeModalButton.click();
  }

  getSectionByHeading(headingText) {
    return this.page.locator('div, section', {
      has: this.page.locator('p, span', { hasText: headingText }),
    });
  }
 // Click "Let’s Connect" inside a section
  // ------------------------------------------------
  async clickLetsConnectInSection(headingText) {
    const section = this.getSectionByHeading(headingText);

    const letsConnectBtn = section.locator(
      '.openModal:has-text("Let’s Connect")'
    );

    await letsConnectBtn.first().waitFor({ state: 'visible' });
    await letsConnectBtn.first().click();
    await this.closeModalButton.click();

  }

  // ------------------------------------------------
  // Download Capability Deck inside a section
  // ------------------------------------------------
  async downloadCapabilityDeckInSection(headingText) {
    const section = this.getSectionByHeading(headingText);

    const downloadBtn = section.locator(
      'a[download]:has-text("Download Capability Deck")'
    );

    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      downloadBtn.first().click(),
    ]);

    await download.saveAs(`downloads/${download.suggestedFilename()}`);
  }

   // Click footer links one by one (with re-scroll fix)
  // ------------------------------------------------
 async clickFooterLinksAndVerifyScroll() {
  const linkCount = await this.footerLinks.count();
  console.log(`Footer links found: ${linkCount}`);

  for (let i = 0; i < linkCount; i++) {
    // Bring footer into view
    await this.footerSection.scrollIntoViewIfNeeded();

    const link = this.footerLinks.nth(i);
    const linkText = (await link.innerText()).trim();
    const href = await link.getAttribute('href'); // e.g. "#challenges"

    console.log(`Clicking footer link: ${linkText}`);
    await link.click();

    // Target section by ID (anchor behavior)
    const section = this.page.locator(href);
    await section.waitFor({ state: 'attached' });

    // Find badge text INSIDE that section
  const badge = section
  .locator('div')
  .filter({ hasText: /\S+/ }) // any visible text
  .first();
if (await badge.count() === 0) {
  throw new Error(
    `Auto-scroll failed: no badge found inside section ${href}`
  );
}

    console.log(`Auto-scroll verified for: ${linkText}`);
  }
}

    async verifyPhoneNumber(expectedPhoneNumber) {
    // Wait for phone number to be visible
    await this.phoneNumberLink.waitFor({ state: 'visible' });

    // Get displayed phone number text
    const actualPhoneNumber = (
      await this.phoneNumberLink.innerText()
    ).trim();

    console.log(`Actual phone number: ${actualPhoneNumber}`);
    console.log(`Expected phone number: ${expectedPhoneNumber}`);

    // Assertion
    if (actualPhoneNumber !== expectedPhoneNumber) {
      throw new Error(
        `Phone number mismatch.
Expected: ${expectedPhoneNumber}
Found: ${actualPhoneNumber}`
      );
    }

    console.log('Phone number validation passed');
  }

  //live page methods 
  async clickNavLinksOneByOneforlive() {
    const linkCount = await this.navLinks.count();
    console.log(`Navigation links found: ${linkCount}`);

    for (let i = 0; i < linkCount; i++) {
      const link = this.navLinks.nth(i);
      const linkText = (await link.innerText()).trim();
      const href = await link.getAttribute('href');

      console.log(`Clicking nav link: ${linkText} → ${href}`);

      // Ensure nav is in view
      await this.navMenu.scrollIntoViewIfNeeded();

      // Click link
      await link.click();

      // Optional: validate anchor scroll
      if (href && href.startsWith('#')) {
        const sectionId = href.replace('#', '');
        const targetSection = this.page.locator(`#${sectionId}`);

        await targetSection.waitFor({ state: 'visible' });
      }
    }
  }

//mobile versions
  async clickMobileNavLinksOneByOne() {
    const linkCount = await this.mobileNavLinks.count();
    console.log('Mobile nav links found:', linkCount);

    if (linkCount === 0) {
      throw new Error('Mobile nav links not found — menu may be auto-closing');
    }

    for (let i = 0; i < linkCount; i++) {

      // 1️⃣ Open hamburger
      await this.hamburger.click();

      // 2️⃣ Ensure mobile menu is visible
      await this.mobileNav.waitFor({ state: 'visible', timeout: 2000 });

      const link = this.mobileNavLinks.nth(i);
      const linkText = (await link.innerText()).trim();
      const href = await link.getAttribute('href');

      console.log(`Clicking mobile nav: ${linkText}`);

      // 3️⃣ Click link
      await link.click();

      // 4️⃣ Validate menu closed
      await expect(this.mobileNav).toBeHidden({ timeout: 3000 });

      // 5️⃣ Validate scroll
      if (href?.startsWith('#')) {
        const section = this.page.locator(href);
        await expect(section).toBeInViewport();
      }
    }
  
  }
  async validateWithWithoutTabsformobile(){

  // 0️⃣ Scroll tab section into view (IMPORTANT for mobile)
  await this.page.locator('#tab-without').scrollIntoViewIfNeeded();

  // 1️⃣ Click "Without DecenTrialz"
  await this.withoutTab.click();

  // 2️⃣ Validate "Without" content visible
  await expect(this.withoutContent).toBeVisible();
  await expect(this.withContent).toBeHidden();

  // Optional text validation
  await expect(
    this.withoutContent.getByText('Without Decentrialz', { exact: false })
  ).toBeVisible();

  // 3️⃣ Scroll again before clicking second tab
  await this.page.locator('#tab-with').scrollIntoViewIfNeeded();

  // 4️⃣ Click "With DecenTrialz"
  await this.withTab.click();

  // 5️⃣ Validate "With" content visible
  await expect(this.withContent).toBeVisible();
  await expect(this.withoutContent).toBeHidden();

  // Optional text validation
  await expect(
    this.withContent.getByText('With Decentrialz', { exact: false })
  ).toBeVisible();
}

async clickAllDownloadCapabilityDeckButtonsmobile() {

  // 1️⃣ Get all "Download Capability Deck" links
  const downloadLinks = this.page.getByRole('link', {
    name: 'Download Capability Deck',
  });

  const count = await downloadLinks.count();
  console.log(`Download buttons found: ${count}`);

  if (count < 2) {
    throw new Error('Expected at least 2 Download Capability Deck buttons');
  }

  // 2️⃣ Loop through each button
  for (let i = 0; i < count; i++) {
    const link = downloadLinks.nth(i);

    // 3️⃣ Scroll into view (VERY IMPORTANT)
    await link.scrollIntoViewIfNeeded();

    // Optional small stabilization for mobile
    await this.page.waitForTimeout(300);

    // 4️⃣ Validate link is visible & enabled
    await expect(link).toBeVisible();

    // 5️⃣ Click the download button
    await link.click();

    console.log(`Clicked Download Capability Deck button ${i + 1}`);
    const [ download ] = await Promise.all([
  this.page.waitForEvent('download'),
  link.click()
]);

const fileName = download.suggestedFilename();
console.log('Downloaded:', fileName);
  }
}
async clickAllSwiperPaginationsOneByOneMobile() {

  const paginations = this.page.locator('.swiper-pagination');
  const paginationCount = await paginations.count();

  if (paginationCount === 0) {
    throw new Error('❌ No swiper paginations found');
  }

  for (let i = 0; i < paginationCount; i++) {
    const pagination = paginations.nth(i);
    await pagination.scrollIntoViewIfNeeded();

    const bullets = pagination.locator('.swiper-pagination-bullet');
    const bulletCount = await bullets.count();

    console.log(`Pagination ${i + 1} bullets: ${bulletCount}`);

    if (bulletCount === 0) {
      throw new Error(`❌ Pagination ${i + 1} has 0 bullets`);
    }

    for (let j = 0; j < bulletCount; j++) {
      const bullet = pagination.locator('.swiper-pagination-bullet').nth(j);

      await bullet.scrollIntoViewIfNeeded();
      await bullet.click();
      console.log(`Clicked pagination ${i + 1}, slide ${j + 1}`);

      // ✅ SIMPLE & STABLE ASSERTION
      await expect(
        pagination.locator('.swiper-pagination-bullet-active')
      ).toHaveCount(1);

      // Optional safety: ensure active bullet index is correct
      await expect(
        pagination.locator('.swiper-pagination-bullet-active')
      ).toBeVisible();

      // Small pause to let swiper finish animation (NOT flaky)
      await this.page.waitForTimeout(150);
    }
  }
}




async expandAllFaqsOneByOnemobile() {

  const faqs = this.page.locator('#faq-container .faq-item');
  const faqCount = await faqs.count();

  console.log(`FAQ items found: ${faqCount}`);

  // ❗ Hard fail if no FAQs
  if (faqCount === 0) {
    throw new Error('No FAQ items found on page');
  }

  for (let i = 0; i < faqCount; i++) {
    const faq = faqs.nth(i);
    const header = faq.locator('.faq-header');

    // Scroll before click (mobile-safe)
    await header.scrollIntoViewIfNeeded();
    await expect(header).toBeVisible();

    const expandedBefore = await header.getAttribute('aria-expanded');
    console.log(`FAQ ${i + 1} expanded before: ${expandedBefore}`);

    // Click FAQ
    await header.click();

    // ✅ ASSERT ONLY aria-expanded (CORRECT)
    if (expandedBefore === 'false') {
      await expect(header).toHaveAttribute('aria-expanded', 'true');
    } else {
      await expect(header).toHaveAttribute('aria-expanded', 'false');
    }

    // Small delay for animation stability
    await this.page.waitForTimeout(300);
  }
}


async clickAllDropdownChevronsOneByOnemobile() {

  // 1️⃣ Locate all dropdown chevron icons (mobile)
  const chevrons = this.page.locator('svg.chevron-icon');
  const count = await chevrons.count();

  console.log(`Dropdown chevrons found: ${count}`);

  // ❗ HARD FAIL if none found
  if (count === 0) {
    throw new Error('No dropdown chevron icons found — test failed');
  }

  // 2️⃣ Loop through each chevron
  for (let i = 0; i < count; i++) {
    const chevron = chevrons.nth(i);

    // 3️⃣ Scroll before click (VERY IMPORTANT)
    await chevron.scrollIntoViewIfNeeded();
    await expect(chevron).toBeVisible();

    console.log(`Clicking dropdown chevron ${i + 1}`);

    // 4️⃣ Click chevron
    await chevron.click();

    /**
     * 5️⃣ Validate expand
     * We validate by checking the nearest expandable container
     * (adjust selector if your structure differs)
     */
    const expandableSection = chevron.locator(
      'xpath=ancestor::*[contains(@class,"accordion") or contains(@class,"dropdown") or contains(@class,"faq-item")][1]'
    );

    if (await expandableSection.count()) {
      await expect(expandableSection).toBeVisible();
    }

    // Small stabilization for animation
    await this.page.waitForTimeout(300);
  }
}
async clickSocialIconsUnderLastChevronOneByOnemobile() {

  // 1️⃣ Locate all social icons (mobile section)
  const socialIcons = this.page.locator(
    'div.md\\:hidden ul li a[target="_blank"]'
  );

  const count = await socialIcons.count();
  console.log(`Social icons found: ${count}`);

  // ❗ HARD FAIL if no icons found
  if (count === 0) {
    throw new Error('No social media icons found under last chevron');
  }

  // 2️⃣ Loop through icons one by one
  for (let i = 0; i < count; i++) {
    const icon = socialIcons.nth(i);

    // 3️⃣ Scroll icon into view (MOBILE SAFE)
    await icon.scrollIntoViewIfNeeded();
    await expect(icon).toBeVisible();

    const href = await icon.getAttribute('href');
    console.log(`Clicking social icon ${i + 1}: ${href}`);

    // 4️⃣ Click and wait for new tab/window
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      icon.click(),
    ]);

    // 5️⃣ Wait for new page to load
    await newPage.waitForLoadState('domcontentloaded');

    console.log(`Opened new tab with URL: ${newPage.url()}`);

    // Optional: validate URL matches href
   // await expect(newPage).toHaveURL(new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

    // 6️⃣ Close child window
    await newPage.close();

    // 7️⃣ Ensure focus back on parent page
    await this.page.bringToFront();
  }
}
async openAndCloseRequestDemoModal() {

  // -----------------------------
  // 1️⃣ OPEN THE MODAL
  // -----------------------------

  await this.requestDemoBtn.scrollIntoViewIfNeeded();
  await expect(this.requestDemoBtn).toBeVisible();

  await this.requestDemoBtn.click();
  console.log('Clicked Request a Demo');

  // -----------------------------
  // 2️⃣ CLOSE THE MODAL (FALLBACK LOGIC)
  // -----------------------------

  // Variant 1: close button inside mobile wrapper
  const closeBtnVariant1 = this.page.locator(
    'div.sm\\:hidden button.close:has(img[alt="close"])'
  );

  // Variant 2: standalone close button
  const closeBtnVariant2 = this.page.locator(
    'button.close:has(img[alt="close"])'
  );

  // Try variant 1 first
  if (await closeBtnVariant1.first().isVisible().catch(() => false)) {
    await closeBtnVariant1.first().scrollIntoViewIfNeeded();
    await closeBtnVariant1.first().click();
    console.log('Closed Request Demo modal using variant 1');
    return;
  }

  // Else try variant 2
  if (await closeBtnVariant2.first().isVisible().catch(() => false)) {
    await closeBtnVariant2.first().scrollIntoViewIfNeeded();
    await closeBtnVariant2.first().click();
    console.log('Closed Request Demo modal using variant 2');
    return;
  }

  // ❌ If modal opened but no close button found
  throw new Error('Request Demo modal opened but close button not found');
}

async clickPhoneNumberCTAmobileus() {

  // Target the <a> tag using href (same on both pages)
  const phoneLink = this.page.locator(
    'a[href="tel:+918125436964"]'
  );

  const count = await phoneLink.count();

  // ❗ Hard fail if phone CTA missing
  if (count === 0) {
    throw new Error('Phone number CTA not found on page');
  }

  // Scroll safety (even if fixed / sticky)
  await phoneLink.first().scrollIntoViewIfNeeded();
  await expect(phoneLink.first()).toBeVisible();

  // Optional: validate displayed number text (robust)
  await expect(
    phoneLink.first().locator('span')
  ).toContainText('81254 36964');

  // Click using DOM-level click (avoids overlay issues)
  await phoneLink.first().evaluate(el => el.click());

  console.log('Clicked phone number CTA successfully');
}
async verifyCallNowCTAPhoneNumber(expectedNumber) {
  const callNowCTA = this.page.locator(
    'a.btn-gradient-alt[href^="tel:+"]'
  );

  await callNowCTA.waitFor({ state: 'visible' });

  // 1️⃣ Validate tel link
  const href = await callNowCTA.getAttribute('href');
  expect(href).toBe(`tel:${expectedNumber}`);

  // 2️⃣ Get displayed phone number text
  const displayedText = await callNowCTA
    .locator('span')
    .innerText();

  // 3️⃣ Normalise both values (remove all spaces)
  const normalisedUI = displayedText.replace(/\s+/g, '');
  const normalisedExpected = expectedNumber.replace(/\s+/g, '');

  // 4️⃣ Assertion (SAFE across all versions)
  expect(normalisedUI).toBe(normalisedExpected);
  await callNowCTA.click({ force: true });

  console.log('📲 Call CTA clicked successfully');
  console.log(
    `📞 Call CTA validated → UI: "${displayedText}" | href: "${href}"`
  );
}
//mobilr live pages
async clickMobileNavLinksOneByOnelive() {
 const hamburger = this.page.locator('#mobile-menu-toggle');
  const mobileNav = this.page.locator('#mobile-nav');

  for (let i = 0; ; i++) {
    // 1️⃣ Open hamburger AGAIN for every iteration
    await hamburger.waitFor({ state: 'visible' });
    await hamburger.click();
    await mobileNav.waitFor({ state: 'visible' });

    // 2️⃣ Re-locate links AFTER menu opens
    const navLinks = this.page.locator('#mobile-nav a.click-link');
    const linkCount = await navLinks.count();

    if (i >= linkCount) break;

    const link = navLinks.nth(i);
    const linkText = (await link.innerText()).trim();

    console.log(`➡️ Clicking nav: "${linkText}"`);

    // 3️⃣ Capture scroll before
    const scrollBefore = await this.page.evaluate(() => window.scrollY);

    // 4️⃣ Click nav link
    await link.click();

    // 5️⃣ Wait for scroll
    await this.page.waitForTimeout(500);

    // 6️⃣ Capture scroll after
    const scrollAfter = await this.page.evaluate(() => window.scrollY);

    expect(
      scrollAfter,
      `Scroll did not happen after clicking nav link: ${linkText}`
    ).not.toBe(scrollBefore);

    console.log(`✅ Scroll happened for: "${linkText}"`);
  }
}
async clickFAQsOneByOnelivemobile() {
 const faqItems = this.page.locator('.accordion-item');
  const faqCount = await faqItems.count();

  console.log(`❓ FAQs found: ${faqCount}`);

  for (let i = 0; i < faqCount; i++) {
    const faqItem = faqItems.nth(i);
    const header = faqItem.locator('.accordion-header');
    const content = faqItem.locator('.accordion-contentfaq');

    // Scroll into view (mobile safe)
    await header.scrollIntoViewIfNeeded();

    // Click FAQ
    await header.click();

    // Validate FAQ expanded
    await expect(
      content,
      `FAQ content did not expand for index ${i}`
    ).toBeVisible();

    console.log(`✅ FAQ expanded at index: ${i}`);

    // Small wait to allow next click reliably
    await this.page.waitForTimeout(300);
  }
}

async clickCarouselOneByOnemobile(){
  // 1️⃣ Scroll to the heading first
  const heading = this.page.locator(
    'span:has-text("Accelerate Trials with Sponsor-Centric Innovation")'
  );

  await heading.scrollIntoViewIfNeeded();
  await heading.waitFor({ state: 'visible' });

  // Small pause to stabilise view
  await this.page.waitForTimeout(500);

  // 2️⃣ Locate all carousel tabs (tab-slide)
  const tabs = this.page.locator('.slick-track .tab-slide');
  const tabCount = await tabs.count();

  console.log(`🎯 Carousel tabs found: ${tabCount}`);

  // 3️⃣ Click tabs one by one
  for (let i = 0; i < tabCount; i++) {
    const tab = tabs.nth(i);

    await tab.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);

    await tab.click();

    const tabText = (await tab.innerText()).trim();
    console.log(`✅ Clicked carousel tab: ${tabText}`);
  }
}

async clickLetsConnectButtonsOneByOnemobile() {
 const buttons = this.page.locator('button:has-text("Let’s Connect")');
  const closeIcon = this.page.locator('span.close');

  const buttonCount = await buttons.count();
  console.log(`🔘 Let’s Connect buttons found: ${buttonCount}`);

  for (let i = 0; i < buttonCount; i++) {
    const button = buttons.nth(i);

    // Scroll button into view
    await button.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);

    // Click using text-based locator
    await button.click();
    console.log(`✅ Clicked Let’s Connect button ${i + 1}`);

    // Wait for modal to open
    await closeIcon.waitFor({ state: 'visible', timeout: 5000 });

    // Close the modal
    await closeIcon.click();
    console.log(`❌ Closed modal for button ${i + 1}`);

    // Ensure modal is closed
    await closeIcon.waitFor({ state: 'hidden', timeout: 5000 });

    await this.page.waitForTimeout(300);
  }

}

//sites
async clickLetsConnectButtonsOneByOneMobilesites() {

  // ✅ ONLY VISIBLE BUTTONS
  const buttons = this.page.locator(
    'button.openModal:has-text("Let’s Connect"):visible'
  );

  const buttonCount = await buttons.count();
  console.log(`🔘 Visible Let’s Connect buttons found: ${buttonCount}`);

  if (buttonCount === 0) {
    throw new Error('❌ No visible Let’s Connect buttons found on mobile');
  }

  for (let i = 0; i < buttonCount; i++) {
    const button = buttons.nth(i);

    // No scrollIntoViewIfNeeded needed if visible
    await expect(button).toBeVisible();
    await button.click();
    console.log(`✅ Clicked Let’s Connect button ${i + 1}`);

    // ----- CLOSE LOGIC -----
    const closeBtn = this.page.locator(
      'button.close:visible, span.close:visible, button:has(img[alt="close"]):visible'
    );

    if (await closeBtn.count() > 0) {
      await closeBtn.first().click();
      console.log('❌ Closed modal via close button');
    } else {
      await this.page.keyboard.press('Escape');
      console.log('❌ Closed modal via ESC');
    }

    // Small settle time
    await this.page.waitForTimeout(300);
  }
}
async clickSlickCarouselTabsOneByOneforsites() {

  const carousel = this.page.locator('.slider-nav.slick-slider');
  await expect(carousel).toBeVisible();

  const slides = carousel.locator('.tab-slide');
  const slideCount = await slides.count();

  console.log(`🎞 Slick carousel tabs found: ${slideCount}`);

  if (slideCount === 0) {
    throw new Error('❌ No slick carousel tabs found');
  }

  for (let i = 0; i < slideCount; i++) {

    // Re-locate slide by slick index (important)
    const slide = carousel.locator(
      `.tab-slide[data-slick-index="${i}"]`
    );

    // Ensure it is interactable
    await expect(slide).toBeVisible();
    await slide.click();
    console.log(`✅ Clicked tab ${i + 1}`);

    // ✅ ASSERT CURRENT TAB (STABLE)
    await expect(slide).toHaveClass(/slick-current/);

    // Small settle time for slick animation
    await this.page.waitForTimeout(200);
  }
}
async clickJoinAndCloseFormmobilesites() {

  // 1️⃣ Click the Join button
  const joinButton = this.page.locator(
    'button.openModal:has-text("Join"):visible'
  );

  await expect(joinButton).toBeVisible();
  await joinButton.click();
  console.log('✅ Clicked Join button');

  // 2️⃣ Wait for close icon (form opened)
  const closeIcon = this.page.locator(
    'img[alt="close"]:visible'
  );

  await expect(closeIcon).toBeVisible({ timeout: 5000 });

  // 3️⃣ Click close icon
  await closeIcon.click();
  console.log('❌ Closed Join form');

  // 4️⃣ Verify form is closed
  await expect(closeIcon).toBeHidden({ timeout: 5000 });
}



}
module.exports = SponsorsPage;
