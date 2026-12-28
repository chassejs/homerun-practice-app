/* ===================================================================
   uiIntegrity.test.js — static checks for Iteration 1 UI/UX fixes
   that are easy to regress: stations list hiding, modal CSS lock,
   service-worker coverage of runtime assets, and tap-target tokens.
   =================================================================== */

'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
let passed = 0, failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log('  PASS: ' + name);
    passed++;
  } catch (e) {
    console.log('  FAIL: ' + name + ' — ' + e.message);
    failed++;
  }
}

function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    throw new Error((label || 'value') + ': expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
  }
}

const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const practice = fs.readFileSync(path.join(root, 'practice.js'), 'utf8');

console.log('ui integrity');

test('styles hide the shared .hidden class used by stations mode', function () {
  assertEqual(/\.hidden\s*\{[^}]*display:\s*none/.test(css), true, '.hidden rule');
});

test('styles lock background scroll while a modal is open', function () {
  assertEqual(css.indexOf('body.modal-open') !== -1, true, 'body.modal-open');
});

test('styles honour prefers-reduced-motion', function () {
  assertEqual(css.indexOf('prefers-reduced-motion') !== -1, true, 'reduced motion query');
});

test('styles define a 44px tap-target token', function () {
  assertEqual(css.indexOf('--tap: 44px') !== -1, true, '--tap token');
});

test('service worker precaches drill videos and install icons', function () {
  assertEqual(sw.indexOf("'/src/drill-videos-data.js'") !== -1, true, 'drill-videos-data.js');
  assertEqual(sw.indexOf("'/brand/icon-32.png'") !== -1, true, 'icon-32');
  assertEqual(sw.indexOf("'/brand/icon-512.png'") !== -1, true, 'icon-512');
});

test('session configuration header is keyboard operable', function () {
  assertEqual(html.indexOf('data-psection="session"') !== -1, true, 'session head');
  assertEqual(html.indexOf('aria-controls="psec-session"') !== -1, true, 'aria-controls');
  assertEqual(html.indexOf('role="button"') !== -1, true, 'role=button');
});

test('load modal closes on Escape and locks scroll', function () {
  assertEqual(practice.indexOf("e.key === 'Escape'") !== -1, true, 'Escape handling');
  assertEqual(practice.indexOf('syncModalLock') !== -1, true, 'scroll lock helper');
  assertEqual(practice.indexOf('closeLoadModal') !== -1, true, 'closeLoadModal');
});

test('planner confirmations use the in-app modal helpers', function () {
  const modal = fs.readFileSync(path.join(root, 'uiModal.js'), 'utf8');
  assertEqual(modal.indexOf('confirmDialog') !== -1, true, 'confirm helper');
  assertEqual(modal.indexOf('promptDialog') !== -1, true, 'prompt helper');
  assertEqual(practice.indexOf('askConfirm(') !== -1, true, 'practice uses askConfirm');
  assertEqual(practice.indexOf('askPrompt(') !== -1, true, 'practice uses askPrompt');
});

test('drill detail uses dedicated age and duration badges', function () {
  assertEqual(practice.indexOf("makeBadge('pbadge-age'") !== -1, true, 'age badge');
  assertEqual(practice.indexOf("makeBadge('pbadge-dur'") !== -1, true, 'duration badge');
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
if (failed) process.exit(1);
