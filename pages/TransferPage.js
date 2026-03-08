const { BasePage } = require("./BasePage");

/**
 * TransferPage — send token flow: recipient, amount, gas, confirmation.
 */
class TransferPage extends BasePage {
    constructor() {
        super();
        // Send form
        this.recipientInput = "~recipient-address-input";
        this.pasteAddressBtn = "~paste-address-btn";
        this.scanQrBtn = "~scan-qr-btn";
        this.amountInput = "~send-amount-input";
        this.maxBtn = "~send-max-btn";
        this.tokenSelector = "~send-token-selector";
        this.tokenOption = "~token-option-";
        this.networkFeeDisplay = "~network-fee";
        this.totalCostDisplay = "~total-cost";
        this.nextBtn = "~send-next-btn";
        // Confirmation screen
        this.confirmScreen = "~confirm-send-screen";
        this.confirmRecipient = "~confirm-recipient";
        this.confirmAmount = "~confirm-amount";
        this.confirmFee = "~confirm-fee";
        this.confirmBtn = "~confirm-send-btn";
        this.rejectBtn = "~reject-send-btn";
        // Status
        this.successScreen = "~send-success-screen";
        this.txHashDisplay = "~tx-hash-display";
        this.pendingScreen = "~send-pending-screen";
        this.failedScreen = "~send-failed-screen";
        // QR Scanner
        this.qrScannerScreen = "~qr-scanner-screen";
        // Validation
        this.invalidAddressErr = "~invalid-address-error";
        this.insufficientFundsErr = "~insufficient-funds-error";
    }

    async enterRecipient(address) {
        await this.typeText(this.recipientInput, address);
        await this.hideKeyboard();
    }

    async selectToken(token) {
        await this.tap(this.tokenSelector);
        await this.tap(`~token-option-${token}`);
    }

    async enterAmount(amount) {
        await this.typeText(this.amountInput, amount.toString());
        await this.hideKeyboard();
    }

    async tapMax() {
        await this.tap(this.maxBtn);
    }

    async tapScanQr() {
        await this.tap(this.scanQrBtn);
        await this.waitForVisible(this.qrScannerScreen);
    }

    async tapNext() {
        await this.tap(this.nextBtn);
        await this.waitForVisible(this.confirmScreen);
    }

    async confirmTransfer() {
        await this.tap(this.confirmBtn);
    }

    async rejectTransfer() {
        await this.tap(this.rejectBtn);
    }

    async waitForSuccess() {
        await this.waitForVisible(this.successScreen, 60000);
    }

    async waitForPending() {
        await this.waitForVisible(this.pendingScreen, 15000);
    }

    async getTxHash() {
        return await this.getText(this.txHashDisplay);
    }

    async getNetworkFee() {
        return await this.getText(this.networkFeeDisplay);
    }

    async isInvalidAddress() {
        return await this.isDisplayed(this.invalidAddressErr);
    }

    async isInsufficientFunds() {
        return await this.isDisplayed(this.insufficientFundsErr);
    }

    async getConfirmRecipient() {
        return await this.getText(this.confirmRecipient);
    }

    async getConfirmAmount() {
        return await this.getText(this.confirmAmount);
    }
}

module.exports = { TransferPage };
