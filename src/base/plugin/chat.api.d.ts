type UnderScriptPluginChat = UnderScriptChat & {
  readonly commands: Readonly<UnderScriptCommands>;
};

interface UnderScriptPlugin {
  readonly chat: Readonly<UnderScriptPluginChat>;
}
