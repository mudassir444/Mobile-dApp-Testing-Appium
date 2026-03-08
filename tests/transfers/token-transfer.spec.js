const { TransferPage } = require("../../pages/TransferPage");
const { WalletPage } = require("../../pages/WalletPage");
const { isValidTxHash } = require("../../helpers/web3.helper");
const { TEST_DATA } = require("../../data/test-data");

describe("Token Transfers", () => {
    let transfer, wallet;

    beforeEach(() => {
        transfer = new TransferPage();
        wallet = new WalletPage();
    });

    // ─── ETH Transfer ─────────────────────────────────────────────

    it("should display send form with recipient and amount inputs", async () => {
        await wallet.tapSend();
        expect(await transfer.isDisplayed(transfer.recipientInput)).toBe(true);
        expect(await transfer.isDisplayed(transfer.amountInput)).toBe(true);
    });

    it("should send ETH to a valid address successfully", async () => {
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.ethAmount);
        await transfer.tapNext();
        await transfer.confirmTransfer();
        await transfer.waitForSuccess();
        const txHash = await transfer.getTxHash();
        expect(isValidTxHash(txHash)).toBe(true);
    });

    it("should show pending state immediately after sending", async () => {
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.smallAmount);
        await transfer.tapNext();
        await transfer.confirmTransfer();
        await transfer.waitForPending();
        expect(await transfer.isDisplayed(transfer.pendingScreen)).toBe(true);
    });

    it("should display network fee before confirming transfer", async () => {
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.smallAmount);
        await transfer.tapNext();
        const fee = await transfer.getNetworkFee();
        expect(fee).not.toBeNull();
        expect(fee.length).toBeGreaterThan(0);
    });

    it("should show correct recipient address on confirmation screen", async () => {
        await wallet.tapSend();
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.smallAmount);
        await transfer.tapNext();
        const recipient = await transfer.getConfirmRecipient();
        expect(recipient.toLowerCase()).toContain(
            TEST_DATA.transfer.toAddress.toLowerCase().slice(-6)
        );
    });

    it("should fill maximum balance on MAX button tap", async () => {
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.tapMax();
        const amount = await transfer.getText(transfer.amountInput);
        expect(parseFloat(amount)).toBeGreaterThan(0);
    });

    // ─── Validation ───────────────────────────────────────────────

    it("should show error for invalid recipient address", async () => {
        await wallet.tapSend();
        await transfer.enterRecipient("invalid-address-xyz");
        expect(await transfer.isInvalidAddress()).toBe(true);
    });

    it("should reject transfer exceeding wallet balance", async () => {
        await wallet.tapSend();
        await transfer.selectToken("ETH");
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount("999999");
        expect(await transfer.isInsufficientFunds()).toBe(true);
    });

    it("should cancel transfer from confirmation screen", async () => {
        await wallet.tapSend();
        await transfer.enterRecipient(TEST_DATA.transfer.toAddress);
        await transfer.enterAmount(TEST_DATA.transfer.smallAmount);
        await transfer.tapNext();
        await transfer.rejectTransfer();
        expect(await wallet.isDisplayed(wallet.sendBtn)).toBe(true);
    });

    // ─── QR Scan ──────────────────────────────────────────────────

    it("should open QR scanner on scan button tap", async () => {
        await wallet.tapSend();
        await transfer.tapScanQr();
        expect(await transfer.isDisplayed(transfer.qrScannerScreen)).toBe(true);
    });
});
