import assert from 'node:assert/strict';
import test from 'node:test';
import { t, resolveLocale, formatDate, localIsoDay } from '../src/functions/i18n.ts';

test('defaults to Persian and recognizes English', () => {
  assert.equal(resolveLocale(null), 'fa');
  assert.equal(resolveLocale('xx'), 'fa');
  assert.equal(resolveLocale('en'), 'en');
  assert.equal(t('Home', 'fa'), 'خانه');
  assert.equal(t('Home', 'en'), 'Home');
  assert.equal(t('IP', 'fa'), 'IP');
  assert.equal(t('MAC', 'fa'), 'MAC');
  assert.equal(t('Local themes help', 'en'), 'Local themes and fonts (optional). If empty, the app uses the CDN.');
});

test('formats leap day and Nowruz without shifting server wall-clock time', () => {
  assert.equal(formatDate('2025-03-20', 'fa'), '۱۴۰۳/۱۲/۳۰');
  assert.equal(formatDate('2026-03-21', 'fa'), '۱۴۰۵/۰۱/۰۱');
  const value = formatDate('2026-12-06 00:01:02', 'fa');
  assert.ok(value.includes('۱۴۰۵/۰۹/۱۵'));
  assert.ok(value.includes('۰۰:۰۱:۰۲'));
});

test('preserves invalid strings and the English/raw date', () => {
  for (const value of ['', 'bad', '2026-02-31', '2026-01-01 25:00:00']) {
    assert.equal(formatDate(value, 'fa'), value);
  }
  assert.equal(formatDate('2026-12-06 00:01:02', 'en'), '2026-12-06 00:01:02');
  assert.equal(localIsoDay(new Date(2026, 11, 6)), '2026-12-06');
});
