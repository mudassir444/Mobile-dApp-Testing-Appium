/**
 * web3.helper.js — Web3 utility functions for Mobile dApp Testing.
 */

function truncateAddress(address) {
    if (!address || address.length < 10) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function isValidTxHash(hash) {
    return /^0x[a-fA-F0-9]{64}$/.test(hash.trim());
}

function isValidAddress(address) {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
}

function parseBalance(text) {
    if (!text) return 0;
    const match = text.match(/[\d,.]+/);
    return match ? parseFloat(match[0].replace(",", "")) : 0;
}

module.exports = { truncateAddress, isValidTxHash, isValidAddress, parseBalance };
