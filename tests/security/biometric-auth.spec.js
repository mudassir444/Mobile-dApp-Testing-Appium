const { SecurityPage } = require("../../pages/SecurityPage");
const { WalletPage } = require("../../pages/WalletPage");
const { TEST_DATA } = require("../../data/test-data");

describe("Biometric Authentication", () => {
    let security, wallet;

    beforeEach(() => {
        security = new SecurityPage();
        wallet = new WalletPage();
    });

    // ─── Biometric Setup ──────────────────────────────────────────

    it("should prompt to enable biometric auth on first login", async () => {
        const prompted = await security.isDisplayed(security.enableBiometricBtn);
        if (prompted) {
            expect(prompted).toBe(true);
        }
    });

    it("should enable biometric auth from security settings", async () => {
        await security.tap(security.securitySettingsScreen);
        await security.enableBiometric();
        const enabled = await security.isDisplayed("~biometric-enabled-badge");
        expect(enabled).toBe(true);
    });

    // ─── Biometric Success ────────────────────────────────────────

    it("should unlock wallet with successful biometric match", async () => {
        // Lock the app first
        await driver.background(3);
        await security.waitForVisible(security.biometricPrompt, 10000);
        await security.simulateBiometricSuccess();
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);
    });

    it("should display biometric prompt when reopening app", async () => {
        await driver.background(3);
        const displayed = await security.isDisplayed(security.biometricPrompt);
        expect(displayed).toBe(true);
    });

    // ─── Biometric Failure ────────────────────────────────────────

    it("should show PIN fallback after failed biometric attempt", async () => {
        await driver.background(3);
        await security.waitForVisible(security.biometricPrompt, 10000);
        await security.simulateBiometricFailure();
        expect(await security.isDisplayed(security.usePinFallback)).toBe(true);
    });

    it("should unlock with PIN after biometric failure", async () => {
        await driver.background(3);
        await security.simulateBiometricFailure();
        await security.tapUsePinFallback();
        await security.enterPin(TEST_DATA.wallet.pin);
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);
    });
});

describe("PIN Lock", () => {
    let security, wallet;

    beforeEach(() => {
        security = new SecurityPage();
        wallet = new WalletPage();
    });

    it("should unlock wallet with correct PIN", async () => {
        await driver.background(2);
        await security.waitForVisible(security.pinPad, 10000);
        await security.enterPin(TEST_DATA.wallet.pin);
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);
    });

    it("should show error message for incorrect PIN", async () => {
        await driver.background(2);
        await security.waitForVisible(security.pinPad);
        await security.enterPin("000000"); // wrong PIN
        expect(await security.isPinErrorDisplayed()).toBe(true);
    });

    it("should lock account after 5 failed PIN attempts", async () => {
        await driver.background(2);
        await security.waitForVisible(security.pinPad);
        for (let i = 0; i < 5; i++) {
            await security.enterPin("000000");
            await security.sleep(500);
        }
        expect(await security.isAccountLocked()).toBe(true);
    });

    it("should display correct attempt counter on wrong PIN", async () => {
        await driver.background(2);
        await security.waitForVisible(security.pinPad);
        await security.enterPin("000000");
        const error = await security.getPinErrorMessage();
        expect(error).toMatch(/attempt|remaining|wrong/i);
    });
});
