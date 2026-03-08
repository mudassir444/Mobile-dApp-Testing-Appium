const { OnboardingPage } = require("../../pages/OnboardingPage");
const { WalletPage } = require("../../pages/WalletPage");
const { SecurityPage } = require("../../pages/SecurityPage");
const { TEST_DATA } = require("../../data/test-data");

describe("Wallet Creation", () => {
    let onboarding, wallet, security;

    beforeEach(() => {
        onboarding = new OnboardingPage();
        wallet = new WalletPage();
        security = new SecurityPage();
    });

    it("should display onboarding screen on first launch", async () => {
        const displayed = await onboarding.isDisplayed(onboarding.getStartedBtn);
        expect(displayed).toBe(true);
    });

    it("should show Create Wallet and Import Wallet options", async () => {
        await onboarding.tapGetStarted();
        expect(await onboarding.isDisplayed(onboarding.createWalletBtn)).toBe(true);
        expect(await onboarding.isDisplayed(onboarding.importWalletBtn)).toBe(true);
    });

    it("should navigate to password setup after tapping Create Wallet", async () => {
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.tapCreateWallet();
        expect(await onboarding.isDisplayed(onboarding.newPasswordInput)).toBe(true);
    });

    it("should create wallet with strong password", async () => {
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.tapCreateWallet();
        await onboarding.setPassword(TEST_DATA.wallet.password);
        expect(await onboarding.isDisplayed(onboarding.seedPhraseGrid)).toBe(true);
    });

    it("should display 12-word seed phrase after wallet creation", async () => {
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.tapCreateWallet();
        await onboarding.setPassword(TEST_DATA.wallet.password);
        const words = await onboarding.getSeedPhrase();
        expect(words.length).toBe(12);
        words.forEach(word => expect(word.trim().length).toBeGreaterThan(0));
    });

    it("should complete wallet creation after seed phrase verification", async () => {
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.tapCreateWallet();
        await onboarding.setPassword(TEST_DATA.wallet.password);
        const words = await onboarding.getSeedPhrase();
        await onboarding.tapISavedIt();
        await onboarding.verifySeedPhrase(words);
        expect(await onboarding.isWalletReady()).toBe(true);
    });

    it("should show wallet home screen with ETH balance after creation", async () => {
        // Assumes wallet creation completed in previous state or app reset
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);
        expect(await wallet.isDisplayed(wallet.sendBtn)).toBe(true);
        expect(await wallet.isDisplayed(wallet.receiveBtn)).toBe(true);
    });
});
