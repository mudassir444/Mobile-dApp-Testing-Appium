/**
 * BasePage — shared Appium interaction methods for all screen objects.
 */
class BasePage {
  /**
   * Wait for an element to be visible.
   * @param {string} selector - Accessibility ID or XPath
   * @param {number} timeout
   */
  async waitForVisible(selector, timeout = 20000) {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }

  /**
   * Tap an element by selector.
   * @param {string} selector
   */
  async tap(selector) {
    const el = await this.waitForVisible(selector);
    await el.click();
  }

  /**
   * Type text into an input field.
   * @param {string} selector
   * @param {string} text
   */
  async typeText(selector, text) {
    const el = await this.waitForVisible(selector);
    await el.clearValue();
    await el.setValue(text);
  }

  /**
   * Get text content of an element.
   * @param {string} selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    const el = await this.waitForVisible(selector);
    return await el.getText();
  }

  /**
   * Check if element is displayed on screen.
   * @param {string} selector
   * @returns {Promise<boolean>}
   */
  async isDisplayed(selector) {
    try {
      const el = await $(selector);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Scroll down on the screen (useful for long lists).
   * @param {number} times - Number of scroll actions
   */
  async scrollDown(times = 1) {
    for (let i = 0; i < times; i++) {
      await driver.execute("mobile: scroll", { direction: "down" });
    }
  }

  /**
   * Scroll up on the screen.
   * @param {number} times
   */
  async scrollUp(times = 1) {
    for (let i = 0; i < times; i++) {
      await driver.execute("mobile: scroll", { direction: "up" });
    }
  }

  /**
   * Wait for a given number of milliseconds.
   * @param {number} ms
   */
  async sleep(ms) {
    await driver.pause(ms);
  }

  /**
   * Take a screenshot — saved automatically by WDIO on failure.
   * @param {string} name
   */
  async screenshot(name) {
    await driver.saveScreenshot(`reports/screenshots/${name}.png`);
  }

  /**
   * Hide the keyboard if visible.
   */
  async hideKeyboard() {
    try {
      await driver.hideKeyboard();
    } catch { /* keyboard may not be open */ }
  }

  /**
   * Get the current platform (iOS or Android).
   * @returns {"iOS" | "Android"}
   */
  getPlatform() {
    return driver.isIOS ? "iOS" : "Android";
  }
}

module.exports = { BasePage };
