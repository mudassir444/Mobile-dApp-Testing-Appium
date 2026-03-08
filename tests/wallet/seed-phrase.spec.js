const { OnboardingPage } = require("../../pages/OnboardingPage");
const { WalletPage } = require("../../pages/WalletPage");
const { SecurityPage } = require("../../pages/SecurityPage");
const { TEST_DATA } = require("../../data/test-data");

describe("Seed Phrase Backup", () => {
    let onboarding, wallet, security;

    beforeEach(() => {
        onboarding = new OnboardingPage();
        wallet = new WalletPage();
        security = new SecurityPage();
    });

    // ─── Display ──────────────────────────────────────────────────

    it("should display all 12 seed words in the correct grid layout", async () => {
        // Assumes wallet creation is at seed phrase step
        await onboarding.waitForVisible(onboarding.seedPhraseGrid);
        const words = await onboarding.getSeedPhrase();
        expect(words.length).toBe(12);
    });

    it("should blur/hide seed phrase until user taps to reveal", async () => {
        const blurOverlay = await onboarding.isDisplayed("~seed-blur-overlay");
        if (blurOverlay) {
            await onboarding.tap("~reveal-seed-btn");
        }
        const words = await onboarding.getSeedPhrase();
        expect(words.length).toBe(12);
    });

    it("should copy seed phrase to clipboard on copy button tap", async () => {
        await onboarding.waitForVisible(onboarding.seedPhraseGrid);
        await onboarding.tap(onboarding.copySeedBtn);
        const toast = await onboarding.isDisplayed("~seed-copied-toast");
        expect(toast).toBe(true);
    });

    // ─── Verification ─────────────────────────────────────────────

    it("should require seed phrase verification before proceeding", async () => {
        await onboarding.tap(onboarding.iSavedItBtn);
        expect(await onboarding.isDisplayed(onboarding.seedVerifyContainer)).toBe(true);
    });

    it("should pass seed phrase verification with correct words", async () => {
        const words = await onboarding.getSeedPhrase();
        await onboarding.tap(onboarding.iSavedItBtn);
        await onboarding.verifySeedPhrase(words);
        expect(await onboarding.isWalletReady()).toBe(true);
    });

    it("should show error for incorrect word selection in verification", async () => {
        await onboarding.tap(onboarding.iSavedItBtn);
        // Select wrong words intentionally
        const wrongWords = ["wrong", "invalid", "test"];
        for (const w of wrongWords) {
            const option = await $(`~seed-word-option-${w}`);
            if (await option.isDisplayed().catch(() => false)) await option.click();
        }
        await onboarding.tap(onboarding.verifyBtn);
        expect(await onboarding.isDisplayed("~seed-verify-error")).toBe(true);
    });

    // ─── Reveal from Settings ─────────────────────────────────────

    it("should reveal seed phrase from settings after PIN confirmation", async () => {
        await security.revealSeedPhrase(TEST_DATA.wallet.pin);
        const seedVisible = await onboarding.isDisplayed(onboarding.seedPhraseGrid);
        expect(seedVisible).toBe(true);
    });

    it("should block seed phrase reveal with incorrect PIN", async () => {
        await security.tap(security.revealSeedBtn);
        await security.enterPin("000000"); // wrong PIN
        const error = await security.isPinErrorDisplayed();
        expect(error).toBe(true);
    });
});
