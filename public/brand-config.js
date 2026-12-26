/* QRCo v2.0.0 — edit companyName here to rebrand all interface text. */
(() => {
  'use strict';
  const config = { companyName: 'CRIVO' };
  window.QRCO_BRAND = Object.freeze(config);
  const excluded = node => !!node.parentElement?.closest('.app-footer,.login-footer,.public-footer,.about-system,.drawer-item');
  const replaceText = node => {
    if (node.nodeType === Node.TEXT_NODE && !excluded(node)) {
      if (node.nodeValue.includes('CLADx')) node.nodeValue = node.nodeValue.replace(/CLADx/g, config.companyName);
    } else if (node.nodeType === Node.ELEMENT_NODE && !excluded(node)) {
      for (const attr of ['alt', 'title', 'aria-label']) {
        const value = node.getAttribute(attr);
        if (value && value.includes('CLADx')) node.setAttribute(attr, value.replace(/CLADx/g, config.companyName));
      }
    }
  };
  const apply = target => {
    if (!target) return;
    replaceText(target);
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node; while ((node = walker.nextNode())) replaceText(node);
  };
  const start = () => {
    apply(document.body);
    new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) apply(node); });
      if (record.type === 'characterData') apply(record.target);
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
    if (document.title.includes('CLADx')) document.title = document.title.replace(/CLADx/g, config.companyName);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
