import eventManager from 'src/utils/eventManager';
import * as settings from 'src/utils/settings/index';
import { global, globalSet } from 'src/utils/global';
import onPage from 'src/utils/onPage';
import sleep from 'src/utils/sleep';
import Translation from 'src/structures/constants/translation';
import Hotkey from 'src/utils/hotkey.class';
import { hotkeys } from 'src/utils/1.variables';

const disable = settings.register({
  name: Translation.Setting('page.select'),
  key: 'underscript.disable.pageselect',
});

const select = document.createElement('select');
select.value = 0;
select.id = 'selectPage';
select.onchange = () => {
  changePage(select.value);
  if (onPage('leaderboard')) {
    eventManager.emit('Rankings:selectPage', select.value);
  }
};

function init() {
  const maxPage = global('getMaxPage')();
  if (maxPage + 1 === select.length) return;
  const local = $(select).empty();
  for (let i = 0; i <= maxPage; i++) {
    local.append(`<option value="${i}">${i + 1}</option>`);
  }
  select.value = global('currentPage');
}

async function initLeaderboard() {
  await sleep();
  init();
  eventManager.emit('Rankings:init');
}

export default function changePage(page) {
  select.value = page;
  if (typeof page !== 'number') page = parseInt(page, 10);
  globalSet('currentPage', page);
  global('showPage')(page);
  $('#btnNext').prop('disabled', page === global('getMaxPage')());
  $('#btnPrevious').prop('disabled', page === 0);
}

eventManager.on(':preload', () => {
  globalSet('showPage', function showPage(page) {
    if (!eventManager.emit({ cancelable: true }, 'preShowPage', page).canceled) {
      this.super(page);
    }
    eventManager.emit('ShowPage', page);
  }, { throws: false });

  if (disable.value() || !global('getMaxPage', { throws: false })) return;
  // Add select dropdown
  $('#currentPage').after(select).hide();

  // Initialization
  globalSet('applyFilters', function applyFilters(...args) {
    this.super(...args);
    sleep().then(init);
  }, { throws: false });
  globalSet('setupLeaderboard', function setupLeaderboard(...args) {
    this.super(...args);
    initLeaderboard();
  }, { throws: false });
  if (global('leaderboard', { throws: false })) initLeaderboard();

  // Update
  eventManager.on('ShowPage', (page) => {
    select.value = page;
  });

  hotkeys.push(new Hotkey('Page select', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const button = document.getElementById(e.key === 'ArrowLeft' ? 'btnPrevious' : 'btnNext');
    if (button && !button.disabled) button.click();
  }, {
    keys: ['ArrowLeft', 'ArrowRight'],
  }));
});
