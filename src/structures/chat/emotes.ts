const EMOTE = /<img class="chat-emote" src="images\/emotes\/([^"]+)\.png" \/>/g;

const codes = new Map<string, string>();

function parse(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

export function syncEmotes(value: unknown): void {
  const list = parse(value);
  if (!Array.isArray(list)) return;
  codes.clear();
  list.forEach((emote) => {
    if (typeof emote?.image === 'string' && typeof emote.code === 'string') {
      codes.set(emote.image, emote.code);
    }
  });
}

export function typedText(text: string): string {
  return text.replace(EMOTE, (tag, image: string) => codes.get(image) ?? tag);
}
