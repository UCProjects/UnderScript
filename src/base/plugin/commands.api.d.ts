type UnderScriptCommandText = string | { toString(): string };

type UnderScriptCommandHandler = (this: UnderScriptEventMeta, command: UnderScriptChatCommand) => unknown;

type UnderScriptCommandOptions = {
  command: string;
  description?: UnderScriptCommandText;
  usage?: UnderScriptCommandText;
  enabled?(): boolean;
  handler?: UnderScriptCommandHandler;
};

type UnderScriptCommandHandle = {
  remove(): boolean;
};

type UnderScriptCommands = {
  register(options: UnderScriptCommandOptions): UnderScriptCommandHandle;
};
