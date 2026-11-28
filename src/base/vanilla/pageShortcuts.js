import eventManager from 'src/utils/eventManager';
import * as settings from 'src/utils/settings/index';
import { global, globalSet } from 'src/utils/global';
import * as hover from 'src/utils/hover';
import Translation from 'src/structures/constants/translation';
import isCtrl from 'src/utils/isCtrl';
import Hotkey from 'src/utils/hotkey.class';
import { hotkeys } from 'src/utils/1.variables';

const disable = settings.register({
  name: Translation.Setting('page.jump'),
  key: 'underscript.disable.quickpages',
});

function ignoring(e) {
  const ignore = disable.value() || !isCtrl(e);
  if (ignore && [0, global('getMaxPage')()].includes(global('currentPage'))) hover.hide();
  return ignore;
}
function enabledHover(text) {
  const show = hover.show(text);
  return function hoverAction(e) {
    if (this.disabled || disable.value()) hover.hide();
    else show(e);
  };
}
function firstPage(e) {
  if (ignoring(e)) return;
  e.preventDefault();
  hover.hide();
  setPage(0);
}
function lastPage(e) {
  if (ignoring(e)) return;
  e.preventDefault();
  hover.hide();
  const page = global('getMaxPage')();
  setPage(page, page);
}
function setPage(page, max = global('getMaxPage')()) {
  global('showPage')(page);
  globalSet('currentPage', page);
  $('#currentPage').text(page + 1);
  $('#btnNext').prop('disabled', page === max);
  $('#btnPrevious').prop('disabled', page === 0);
}

eventManager.on(':preload', () => {
  if (!global('getMaxPage', { throws: false })) return;
  const next = $('#btnNext').on('click.script', lastPage);
  const prev = $('#btnPrevious').on('click.script', firstPage);
  eventManager.on('underscript:ready', () => {
    prev.hover(enabledHover(`${Translation.General('page.first')}`));
    next.hover(enabledHover(`${Translation.General('page.last')}`));
  });
  hotkeys.push(new Hotkey('First/Last page', (e) => {
    if (e.altKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft') firstPage(e);
    else lastPage(e);
  }, {
    keys: ['ArrowLeft', 'ArrowRight'],
  }));
});
