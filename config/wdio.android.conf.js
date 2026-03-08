require("dotenv").config();
const { SHARED_CAPS, SHARED_CONFIG } = require("./caps.config");

/**
 * WebdriverIO config for Android (UiAutomator2 via Appium 2)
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
        platformName: "Android",
        "appium:automationName": "UiAutomator2",
        "appium:deviceName": process.env.ANDROID_DEVICE_NAME || "Pixel_7_API_34",
        "appium:platformVersion": process.env.ANDROID_PLATFORM_VERSION || "14.0",
        "appium:app": process.env.ANDROID_APP_PATH || "",
        "appium:appPackage": process.env.ANDROID_APP_PACKAGE || "com.example.cryptowallet",
        "appium:appActivity": process.env.ANDROID_APP_ACTIVITY || "com.example.cryptowallet.MainActivity",
        // Android-specific settings
        "appium:skipServerInstallation": false,
        "appium:autoGrantPermissions": true,
        "appium:ignoreHiddenApiPolicyError": true,
        "appium:uiautomator2ServerLaunchTimeout": 60000,
        "appium:uiautomator2ServerInstallTimeout": 60000,
    }],
};
