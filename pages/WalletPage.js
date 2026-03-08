const { BasePage } = require("./BasePage");

/**
 * WalletPage — main wallet screen: balance, assets, address, send/receive.
 */
class WalletPage extends BasePage {
    constructor() {
        super();
        // Home screen
        this.walletAddress = "~wallet-address";
        this.totalBalance = "~total-balance";
        this.ethBalance = "~eth-balance";
        this.tokenList = "~token-list";
        this.tokenRow = "~token-row-";
        this.sendBtn = "~send-btn";
        this.receiveBtn = "~receive-btn";
        this.swapBtn = "~swap-btn";
        // Network selector
        this.networkSelector = "~network-selector";
        this.networkOption = "~network-option-";
        this.networkBadge = "~network-badge";
        // Copy address
        this.copyAddressBtn = "~copy-address-btn";
        this.addressCopiedToast = "~address-copied-toast";
        // QR code
        this.qrCodeDisplay = "~wallet-qr-code";
        // Receive sheet
        this.receiveSheet = "~receive-bottom-sheet";
        this.receiveAddress = "~receive-address-text";
    }

    async getWalletAddress() {
        return await this.getText(this.walletAddress);
    }

    async getTotalBalance() {
        return await this.getText(this.totalBalance);
    }

    async getEthBalance() {
        return await this.getText(this.ethBalance);
    }

    async getTokenBalance(token) {
        return await this.getText(`~token-balance-${token}`);
    }

    async tapSend() {
        await this.tap(this.sendBtn);
    }

    async tapReceive() {
        await this.tap(this.receiveBtn);
        await this.waitForVisible(this.receiveSheet);
    }

    async copyAddress() {
        await this.tap(this.copyAddressBtn);
        await this.waitForVisible(this.addressCopiedToast, 5000);
    }

    async getReceiveAddress() {
        await this.tapReceive();
        return await this.getText(this.receiveAddress);
    }

    async switchNetwork(networkName) {
        await this.tap(this.networkSelector);
        await this.tap(`~network-option-${networkName}`);
        await this.waitForVisible(this.networkBadge);
    }

    async getCurrentNetwork() {
        return await this.getText(this.networkBadge);
    }

    async isQrCodeDisplayed() {
        await this.tapReceive();
        return await this.isDisplayed(this.qrCodeDisplay);
    }

    async getTokenCount() {
        const tokens = await $$(this.tokenList);
        return tokens.length;
    }
}

module.exports = { WalletPage };
