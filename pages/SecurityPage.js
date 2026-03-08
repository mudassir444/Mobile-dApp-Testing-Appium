const { BasePage } = require("./BasePage");

/**
 * SecurityPage — PIN lock, biometric auth, and session security.
 */
class SecurityPage extends BasePage {
    constructor() {
        super();
        // PIN
        this.pinPad = "~pin-pad";
        this.pinDot = "~pin-dot-";
        this.pinKey = "~pin-key-";
        this.pinDeleteBtn = "~pin-delete-btn";
        this.pinHeader = "~pin-header";
        this.pinErrorMsg = "~pin-error-message";
        // Biometric
        this.biometricPrompt = "~biometric-prompt";
        this.enableBiometricBtn = "~enable-biometric-btn";
        this.biometricSuccess = "~biometric-success";
        this.biometricFailed = "~biometric-failed";
        this.usePinFallback = "~use-pin-fallback-btn";
        // Security settings
        this.securitySettingsScreen = "~security-settings-screen";
        this.autoLockSelector = "~auto-lock-selector";
        this.changePinBtn = "~change-pin-btn";
        this.revealSeedBtn = "~reveal-seed-btn";
        this.revealSeedConfirm = "~reveal-seed-confirm-btn";
        // Lockout
        this.accountLockedScreen = "~account-locked-screen";
        this.forgotPinBtn = "~forgot-pin-btn";
        this.resetWalletBtn = "~reset-wallet-btn";
    }

    async enterPin(pin) {
        for (const digit of pin.toString().split("")) {
            await this.tap(`~pin-key-${digit}`);
        }
    }

    async enableBiometric() {
        await this.tap(this.enableBiometricBtn);
    }

    async simulateBiometricSuccess() {
        if (driver.isIOS) {
            await driver.execute("mobile: sendBiometricMatch", { type: "touchId", match: true });
        } else {
            await driver.fingerprint(1); // enrolled fingerprint ID
        }
    }

    async simulateBiometricFailure() {
        if (driver.isIOS) {
            await driver.execute("mobile: sendBiometricMatch", { type: "touchId", match: false });
        } else {
            await driver.fingerprint(0); // unmatched fingerprint ID
        }
    }

    async isBiometricPromptDisplayed() {
        return await this.isDisplayed(this.biometricPrompt);
    }

    async tapUsePinFallback() {
        await this.tap(this.usePinFallback);
    }

    async isPinErrorDisplayed() {
        return await this.isDisplayed(this.pinErrorMsg);
    }

    async getPinErrorMessage() {
        return await this.getText(this.pinErrorMsg);
    }

    async isAccountLocked() {
        return await this.isDisplayed(this.accountLockedScreen);
    }

    async setAutoLock(minutes) {
        await this.tap(this.autoLockSelector);
        await this.tap(`~auto-lock-option-${minutes}min`);
    }

    async revealSeedPhrase(pin) {
        await this.tap(this.revealSeedBtn);
        await this.enterPin(pin);
        await this.tap(this.revealSeedConfirm);
    }
}

module.exports = { SecurityPage };
