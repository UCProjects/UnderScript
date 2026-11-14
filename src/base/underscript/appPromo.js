import eventManager from 'src/utils/eventManager';
import { infoToast } from 'src/utils/2.toasts';
import { isApp, window } from 'src/utils/1.variables';
import Translation from 'src/structures/constants/translation';

const APP_URL = 'https://app.uc.feildmaster.com/';

if (!isApp) {
  eventManager.on('underscript:ready', () => {
    infoToast({
      title: Translation.Toast('app'),
      text: Translation.Toast('app.text'),
      className: 'dismissable',
      buttons: [{
        text: Translation.Toast('app.open'),
        onClick: () => window.open(APP_URL, '_blank', 'noopener'),
      }, {
        text: Translation.DISMISS,
      }],
    }, 'underscript.notice.app');
  });
}
