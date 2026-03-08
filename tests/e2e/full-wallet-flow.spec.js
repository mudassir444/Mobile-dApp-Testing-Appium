const { OnboardingPage } = require("../../pages/OnboardingPage");
const { WalletPage } = require("../../pages/WalletPage");
const { TransferPage } = require("../../pages/TransferPage");
const { SecurityPage } = require("../../pages/SecurityPage");
const { isValidTxHash } = require("../../helpers/web3.helper");
const { TEST_DATA } = require("../../data/test-data");

describe("E2E — Full Wallet Journey", () => {
    let onboarding, wallet, transfer, security;

    before(() => {
        onboarding = new OnboardingPage();
        wallet = new WalletPage();
        transfer = new TransferPage();
        security = new SecurityPage();
    });

    it("Golden Path: Create wallet → backup seed → send token → verify tx", async () => {
        // STEP 1: Onboarding
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.tapCreateWallet();

        // STEP 2: Set password
        await onboarding.setPassword(TEST_DATA.wallet.password);

        // STEP 3: Backup seed phrase
        const seedWords = await onboarding.getSeedPhrase();
        expect(seedWords.length).toBe(12);
        await onboarding.tapISavedIt();

        // STEP 4: Verify seed phrase
        await onboarding.verifySeedPhrase(seedWords);
        expect(await onboarding.isWalletReady()).toBe(true);

        // STEP 5: Verify wallet home screen
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);

        // STEP 6: Copy wallet address
        const address = await wallet.getWalletAddress();
        expect(address).toMatch(/^0x[a-fA-F0-9]{40}$/);

        // STEP 7: Send token
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.smallAmount);
        await transfer.tapNext();
        await transfer.confirmTransfer();
        await transfer.waitForSuccess();

        // STEP 8: Verify transaction hash
        const txHash = await transfer.getTxHash();
        expect(isValidTxHash(txHash)).toBe(true);
    });

    it("Golden Path: Import wallet → unlock with biometric → view balance", async () => {
        // STEP 1: Import wallet using seed phrase
        await onboarding.tapGetStarted();
        await onboarding.acceptTerms();
        await onboarding.importWithSeedPhrase(TEST_DATA.wallet.seedPhrase);

        // STEP 2: Set PIN
        await security.waitForVisible(security.pinPad);
        await security.enterPin(TEST_DATA.wallet.pin);
        await security.enterPin(TEST_DATA.wallet.pin); // confirm PIN

        // STEP 3: Enable biometric
        await security.enableBiometric();

        // STEP 4: Lock and unlock with biometric
        await driver.background(3);
        await security.simulateBiometricSuccess();

        // STEP 5: Verify wallet is accessible
        expect(await wallet.isDisplayed(wallet.totalBalance)).toBe(true);
        const balance = await wallet.getTotalBalance();
        expect(parseFloat(balance)).toBeGreaterThanOrEqual(0);
    });

    it("Golden Path: Receive QR code → verify address matches wallet", async () => {
        const homeAddress = await wallet.getWalletAddress();
        const receiveAddress = await wallet.getReceiveAddress();
        // Both should reference the same wallet
        expect(receiveAddress.toLowerCase()).toContain(
            homeAddress.toLowerCase().slice(-6)
        );
        expect(await wallet.isQrCodeDisplayed()).toBe(true);
    });
});
