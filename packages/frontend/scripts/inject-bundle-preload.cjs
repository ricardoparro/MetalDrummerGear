#!/usr/bin/env node
/**
 * Prioritize the first screen before Expo startup. A defer attribute delays
 * execution but still downloads both large bundles alongside the hero.
 */

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '../dist');
const jsDir = path.join(distDir, '_expo/static/js/web');
const indexHtmlPath = path.join(distDir, 'index.html');

// This function runs in the browser. The homepage links already work without
// React. Give the images or tiny reading preview a frame to paint before the
// app competes for bandwidth and the main thread. All other routes start now.
function startAfterFirstPaint() {
  const entry = document.currentScript.previousElementSibling;
  let deadline;
  function start() {
    if (!entry.isConnected) return;
    clearTimeout(deadline);
    for (const original of entry.content.querySelectorAll('script[src]')) {
      const script = document.createElement('script');
      script.async = false; // Preserve Metro runtime → common → app order.
      for (const {name, value} of original.attributes) {
        if (name !== 'defer') script.setAttribute(name, value);
      }
      document.body.appendChild(script);
    }
    entry.remove();
  }
  const photos = document.querySelectorAll('#critical-hero .mf-world img');
  if (document.hidden || (!photos.length && !window.__mfPreview)) return start();
  // Never wait on a stalled CDN, a failed preview or a background tab.
  deadline = setTimeout(start, 350);
  const ready = window.__mfPreview || Promise.all(Array.from(photos, img =>
    img.decode ? img.decode() : Promise.resolve()));
  ready.then(() => requestAnimationFrame(() => requestAnimationFrame(start)), start);
}

function findMainBundle() {
  try {
    const files = fs.readdirSync(jsDir);
    // Find the main index bundle (largest, starts with 'index-')
    const indexBundle = files.find(f => f.startsWith('index-') && f.endsWith('.js'));
    if (indexBundle) {
      return `/_expo/static/js/web/${indexBundle}`;
    }
    console.warn('[inject-bundle-preload] Could not find index bundle');
    return null;
  } catch (err) {
    console.warn('[inject-bundle-preload] Error reading JS dir:', err.message);
    return null;
  }
}

function findCommonChunk() {
  try {
    const files = fs.readdirSync(jsDir);
    // Find the common chunk (shared React/vendor code)
    const commonBundle = files.find(f => f.startsWith('__common-') && f.endsWith('.js'));
    if (commonBundle) {
      return `/_expo/static/js/web/${commonBundle}`;
    }
    return null;
  } catch (err) {
    return null;
  }
}

function injectPreloads() {
  const mainBundle = findMainBundle();
  const commonChunk = findCommonChunk();
  
  if (!mainBundle) throw new Error('Missing Expo main bundle');

  let html = fs.readFileSync(indexHtmlPath, 'utf-8');
  if (html.includes('<template id="expo-entry">')) return;
  // Do not preload Expo before the route's actual content.
  html = html.replace('<!-- MAIN_BUNDLE_PRELOAD -->', '');
  html = html.replace(
    new RegExp(`<script src="${mainBundle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'),
    `<script src="${mainBundle}" fetchpriority="high"`
  );
  
  // Expo emits a contiguous group of classic deferred scripts. Only wrap
  // that group, leaving the analytics guard and other integrations alone.
  const pattern = /(?:<script src="\/_expo\/static\/js\/web\/[\w.-]+\.js"[^>]* defer><\/script>\s*)+/g;
  const entries = html.match(pattern) || [];
  if (entries.length !== 1 || !entries[0].includes(mainBundle) ||
      (commonChunk && !entries[0].includes(commonChunk))) {
    throw new Error('Unexpected Expo entry scripts. Check the exported HTML before deploying.');
  }
  html = html.replace(pattern, scripts =>
    `<template id="expo-entry">${scripts}</template><script>(${startAfterFirstPaint})();</script>`);
  fs.writeFileSync(indexHtmlPath, html);
  
  console.log('[inject-bundle-preload] Prepared ordered Expo startup:');
  console.log(`  - Main bundle: ${mainBundle}`);
  if (commonChunk) {
    console.log(`  - Common chunk: ${commonChunk}`);
  }
}

// Run
injectPreloads();
