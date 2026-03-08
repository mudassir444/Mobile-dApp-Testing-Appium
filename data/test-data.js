/**
 * test-data.js — Centralised test data for Mobile dApp tests.
 */

const TEST_DATA = {
    wallet: {
        password: process.env.TEST_WALLET_PASSWORD || "TestWallet123!",
        pin: process.env.TEST_WALLET_PIN || "123456",
        seedPhrase: process.env.TEST_SEED_PHRASE || "test test test test test test test test test test test junk",
    },
    transfer: {
        toAddress: process.env.TEST_WALLET_ADDRESS || "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
        smallAmount: "0.01",
        ethAmount: "0.05",
    }
};

module.exports = { TEST_DATA };
