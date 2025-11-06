exports.config = {
  runner: 'local',
  specs: ['./test14.js'],
  maxInstances: 1,

  framework: 'mocha',
  mochaOpts: { timeout: 120000 },

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],

  services: [
    ['appium', { args: { relaxedSecurity: true } }]
  ],

  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'io.appium.android.apis',
    'appium:appActivity': '.ApiDemos',
    'appium:noReset': true,
    'appium:newCommandTimeout': 120
  }]
};