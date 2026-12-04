// Opens the live call with Larkspur's AI agent from anywhere on the site (handled by CallDialog in Chrome.tsx).
export const OPEN_CALL = "larkspur:open-call";
export function openCall() {
  window.dispatchEvent(new Event(OPEN_CALL));
}
