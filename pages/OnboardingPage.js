const { BasePage } = require("./BasePage");

/**
 * OnboardingPage — wallet creation, import, and initial setup screens.
 */
class OnboardingPage extends BasePage {
    constructor() {
        super();
        // Selectors — using Accessibility IDs (cross-platform)
        this.createWalletBtn = "~create-wallet-btn";
        this.importWalletBtn = "~import-wallet-btn";
        this.getStartedBtn = "~get-started-btn";
        this.agreeTermsToggle = "~agree-terms-toggle";
        this.continueBtn = "~continue-btn";
        // Wallet creation
        this.newPasswordInput = "~new-password-input";
        this.confirmPasswordInput = "~confirm-password-input";
        this.createPasswordBtn = "~create-password-btn";
        // Seed phrase
        this.seedPhraseGrid = "~seed-phrase-grid";
        this.seedWord = "~seed-word-";
        this.copySeedBtn = "~copy-seed-btn";
        this.iSavedItBtn = "~i-saved-seed-btn";
        // Seed verification
        this.seedVerifyContainer = "~seed-verify-container";
        this.seedWordOption = "~seed-word-option-";
        this.verifyBtn = "~verify-seed-btn";
        // Import
        this.seedPhraseInput = "~seed-phrase-input";
        this.importBtn = "~import-wallet-confirm-btn";
        // Success
        this.walletReadyScreen = "~wallet-ready-screen";
        this.walletReadyTitle = "~wallet-ready-title";
    }

    async tapGetStarted() {
        await this.tap(this.getStartedBtn);
    }

    async acceptTerms() {
        await this.tap(this.agreeTermsToggle);
        await this.tap(this.continueBtn);
    }

    async tapCreateWallet() {
        await this.tap(this.createWalletBtn);
    }

    async tapImportWallet() {
        await this.tap(this.importWalletBtn);
    }

    async setPassword(password) {
        await this.typeText(this.newPasswordInput, password);
        await this.typeText(this.confirmPasswordInput, password);
        await this.hideKeyboard();
        await this.tap(this.createPasswordBtn);
    }

    async getSeedPhrase() {
        await this.waitForVisible(this.seedPhraseGrid);
        const words = [];
        for (let i = 1; i <= 12; i++) {
            const wordEl = await $(`~seed-word-${i}`);
            words.push(await wordEl.getText());
        }
        return words;
    }

    async tapISavedIt() {
        await this.tap(this.iSavedItBtn);
    }

    async verifySeedPhrase(words) {
        // The app shows 3 random word positions to verify
        await this.waitForVisible(this.seedVerifyContainer);
        const prompts = await $$("~seed-verify-prompt");
        for (const prompt of prompts) {
            const position = parseInt(await prompt.getAttribute("data-position"));
            const correctWord = words[position - 1];
            await this.tap(`~seed-word-option-${correctWord}`);
        }
        await this.tap(this.verifyBtn);
    }

    async importWithSeedPhrase(seedPhrase) {
        await this.tap(this.importWalletBtn);
        await this.typeText(this.seedPhraseInput, seedPhrase);
        await this.hideKeyboard();
        await this.tap(this.importBtn);
    }

    async isWalletReady() {
        return await this.isDisplayed(this.walletReadyScreen);
    }
}

module.exports = { OnboardingPage };
