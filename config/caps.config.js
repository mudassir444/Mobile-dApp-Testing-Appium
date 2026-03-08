require("dotenv").config();

/**
 * Shared Appium capabilities and WDIO base config.
 */
const SHARED_CAPS = {
    "appium:newCommandTimeout": 240,
    "appium:autoGrantPermissions": true,
    "appium:noReset": false,
    "appium:fullReset": false,
};

const SHARED_CONFIG = {
    runner: "local",
    maxInstances: 1,
    logLevel: "info",
    bail: 0,
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: "mocha",
    reporters: [
        "spec",
        ["allure", {
            outputDir: "allure-results",
            disableWebdriverStepsReporting: false,
            useCucumberStepReporter: false,
        }],
    ],
    mochaOpts: {
        ui: "bdd",
        timeout: 120000,
    },
    services: [["appium", {
        command: "appium",
        args: {
            port: parseInt(process.env.APPIUM_PORT) || 4723,
            relaxedSecurity: true,
        },
    }]],
};

module.exports = { SHARED_CAPS, SHARED_CONFIG };
