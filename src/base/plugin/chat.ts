import wrap from 'src/utils/2.pokemon';
import { registerModule } from 'src/utils/plugin';
import chat from 'src/structures/chat/chat';
import commands from './commands';

type ChatEvent = keyof UnderScriptChatEvents;

type ChatListener<K extends ChatEvent> = (
  this: UnderScriptEventMeta,
  ...args: UnderScriptChatEvents[K]
) => unknown;

wrap(() => {
  const name = 'chat';

  function mod(plugin: UnderScriptPlugin): Readonly<UnderScriptPluginChat> {
    function log(error: unknown, event: string, args: unknown[]) {
      plugin.logger.error(`Chat event error (${event}):\n`, error, '\n', JSON.stringify({ args }));
    }

    function wrapper<K extends ChatEvent>(fn: ChatListener<K>, event: K) {
      function listener(this: UnderScriptEventMeta, ...args: UnderScriptChatEvents[K]) {
        if (!plugin.isActive) return undefined;
        try {
          const val = fn.call(this, ...args);
          if (val instanceof Promise) {
            return val.catch((error) => log(error, event, args));
          }
          return val;
        } catch (e) {
          log(e, event, args);
        }
        return undefined;
      }
      listener.plugin = plugin;
      listener.original = fn;
      return listener;
    }

    const obj: UnderScriptPluginChat = {
      commands: commands(plugin),
      get connected() {
        return chat.connected;
      },
      get replaced() {
        return chat.replaced;
      },
      get channels() {
        return chat.channels;
      },
      get self() {
        return chat.self;
      },
      get friends() {
        return chat.friends;
      },
      on(event, fn) {
        if (typeof fn !== 'function') throw new Error('Must pass a function');
        chat.on(event, wrapper(fn, event));
        return obj;
      },
      once(event, fn) {
        if (typeof fn !== 'function') throw new Error('Must pass a function');
        chat.once(event, wrapper(fn, event));
        return obj;
      },
      off(event, fn) {
        chat.off(event, fn);
        return obj;
      },
      reconnect: () => chat.reconnect(),
      channel: (target) => chat.channel(target),
      open: (target) => chat.open(target),
      user: (who) => chat.user(who),
      send: (channel, text) => chat.send(channel, text),
    };

    return Object.freeze(obj);
  }

  registerModule(name, mod, 'logger');
});
