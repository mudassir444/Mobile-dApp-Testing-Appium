require("dotenv").config();
const { SHARED_CAPS, SHARED_CONFIG } = require("./caps.config");

/**
 * WebdriverIO config for iOS (XCUITest via Appium 2)
 */
exports.config = {
    ...SHARED_CONFIG,

    hostname: process.env.APPIUM_HOST || "127.0.0.1",
    port: parseInt(process.env.APPIUM_PORT) || 4723,
    path: "/",

    specs: ["./tests/**/*.spec.js"],
    exclude: [],

    capabilities: [{
        ...SHARED_CAPS,
        platformName: "iOS",
        "appium:automationName": "XCUITest",
        "appium:deviceName": process.env.IOS_DEVICE_NAME || "iPhone 15 Pro",
        "appium:platformVersion": process.env.IOS_PLATFORM_VERSION || "17.0",
        "appium:app": process.env.IOS_APP_PATH || "",
        "appium:bundleId": process.env.IOS_BUNDLE_ID || "com.example.cryptowallet",
        "appium:udid": process.env.IOS_UDID || "auto",
        "appium:showXcodeLog": false,
        "appium:wdaLocalPort": 8100,
        "appium:usePrebuiltWDA": false,
        // iOS-specific: Allow biometric prompts in tests
        "appium:allowTouchIdEnroll": true,
    }],
};
