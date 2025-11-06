const { expect } = require('chai');

async function openMenuByText(txt) {
  const selector = `android=new UiScrollable(
      new UiSelector().resourceId("android:id/list")
    ).scrollIntoView(
      new UiSelector().text("${txt}")
    )`;
  await $(selector).click();
}

describe('API Demos - Text Entry dialog', () => {
  it('navigasi dan isi name & password lalu OK', async () => {
    await openMenuByText('App');
    await openMenuByText('Alert Dialogs');
    await openMenuByText('Text Entry dialog');

    const nameField = await $('id=io.appium.android.apis:id/username_edit');
    const passField = await $('id=io.appium.android.apis:id/password_edit');

    await nameField.setValue('Septian');
    await passField.setValue('Rahasia123');

    await $('id=android:id/button1').click();

    const backTitle = await $('android=new UiSelector().text("Alert Dialogs")');
    expect(await backTitle.isExisting()).to.equal(true);
  });
});