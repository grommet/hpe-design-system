// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-disable no-undef */
import { ClientFunction, Selector } from 'testcafe';
import {
  baseUrl,
  DESKTOP_WIDTH,
  getLocation,
  MOBILE_WIDTH,
  tabToHref,
} from '../utils';

fixture('Home page').page(baseUrl);

const isDesktopViewport = ClientFunction(() => window.innerWidth > 768);

[
  { width: DESKTOP_WIDTH, name: 'desktop' },
  { width: MOBILE_WIDTH, name: 'mobile' },
].forEach(({ width, name }) => {
  test(`homepage hero starts at the top on ${name}`, async t => {
    const page = Selector('main > div');
    const hero = page.child('div').nth(0);

    await t
      .resizeWindow(width, 720)
      .expect(isDesktopViewport())
      .eql(name === 'desktop')
      .expect(hero.getBoundingClientRectProperty('top'))
      .eql(0)
      .expect(page.getStyleProperty('padding-bottom'))
      .notEql('0px');
  });
});

test('other pages retain their themed page padding', async t => {
  await t.navigateTo(`${baseUrl}/components/button`);
  const page = Selector('main > div');

  await t
    .expect(page.getStyleProperty('padding-top'))
    .notEql('0px')
    .expect(page.getStyleProperty('padding-bottom'))
    .notEql('0px');
});

test('shared header has no extra page padding', async t => {
  const header = Selector('#search-button').parent().parent();
  const headerPage = header.parent().parent();

  await t
    .expect(headerPage.getStyleProperty('padding-top'))
    .eql('0px')
    .expect(headerPage.getStyleProperty('padding-bottom'))
    .eql('0px')
    .expect(header.getStyleProperty('padding-top'))
    .notEql('0px')
    .navigateTo(`${baseUrl}/foundation/surfaces`)
    .expect(headerPage.getStyleProperty('padding-top'))
    .eql('0px')
    .expect(headerPage.getStyleProperty('padding-bottom'))
    .eql('0px');
});

test('should navigate to correct path in Header when clicked on', async t => {
  const page = 'Components';
  const element = Selector('a').withText(page);
  const expectedPath = await element.getAttribute('href');

  await t.click(element).expect(getLocation()).contains(expectedPath);
});

test(`should navigate to correct path in Header when choosen 
  via keyboard`, async t => {
  const page = 'Components';
  const element = Selector('a').withText(page);
  const expectedPath = await element.getAttribute('href');

  await tabToHref(t, expectedPath);

  await t.pressKey('enter').expect(getLocation()).contains(expectedPath);
});

// eslint-disable-next-line max-len
test('should navigate to correct card in home page when clicked on', async t => {
  const page = 'Color';
  const element = Selector('a').withText(page);
  const expectedPath = await element.getAttribute('href');

  await t.click(element).expect(getLocation()).contains(expectedPath);
});

// Temporarily commenting out test because the site is functioning properply,
// but our function calculating how many tabs to an item is not. Will uncomment
// once it has been resolved, but don't want to block other tests from running
// as we make commits
// eslint-disable-next-line max-len
test('should navigate to correct path in home page card when choosen via keyboard', async t => {
  const page = 'Color';
  const element = Selector('a').withText(page);
  const expectedPath = await element.getAttribute('href');

  await tabToHref(t, expectedPath);

  await t.pressKey('enter').expect(getLocation()).contains(expectedPath);
});
