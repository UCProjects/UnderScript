import eventManager from 'src/utils/eventManager';
import { hotkeys } from 'src/utils/1.variables';
import isFormField from 'src/utils/isFormField';

function handle(event) {
  const click = event instanceof MouseEvent;
  [...hotkeys].forEach((v) => {
    const key = click ? event.button : event.key;
    if (click ? v.clickbound(key) : v.keybound(key)) {
      v.run(event);
    }
  });
}

eventManager.on(':preload', function always() {
  // Bind hotkey listeners
  document.addEventListener('mouseup', (event) => {
    // if (false) return; // TODO: Check for clicking in chat
    handle(event, true);
  });
  document.addEventListener('keyup', (event) => {
    if (isFormField(event.target)) return;
    handle(event);
  });
});
