const FORM_FIELDS = ['INPUT', 'SELECT', 'TEXTAREA'];

export default function isFormField(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || FORM_FIELDS.includes(target.tagName));
}
