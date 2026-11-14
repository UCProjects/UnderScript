import eventManager from 'src/utils/eventManager';
import { infoToast } from 'src/utils/2.toasts';
import addMenuButton from 'src/utils/menubuttons';
import addFooterLink from 'src/utils/footerlinks';
import { isApp, window } from 'src/utils/1.variables';
import Translation from 'src/structures/constants/translation';

if (!isApp) {
  const APP_URL = 'https://app.uc.feildmaster.com/';
  const ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="vertical-align: -3px;"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg>';

  eventManager.on('underscript:ready', () => {
    const text = `${Translation.Toast('app.open')}`;

    infoToast({
      title: Translation.Toast('app'),
      text: Translation.Toast('app.text'),
      className: 'dismissable',
      buttons: [{
        text,
        onClick: () => window.open(APP_URL, '_blank', 'noopener'),
      }, {
        text: Translation.DISMISS,
      }],
    }, 'underscript.notice.app');

    addFooterLink(
      $('[data-i18n="[html]footer-wiki"]'),
      `<a href="${APP_URL}" target="_blank" rel="noopener noreferrer">${ICON} <span>${text}</span></a>`,
    );

    eventManager.on(':load', () => {
      const item = addMenuButton(`${ICON} ${text}`, APP_URL);
      if (!item) return;
      const link = item.querySelector('a');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  });
}
