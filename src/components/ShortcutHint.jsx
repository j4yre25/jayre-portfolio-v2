const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export const modKey = isMac ? "⌘" : "Ctrl";

export default function ShortcutHint({ k = "K" }) {
  return (
    <span className="kbd-group" aria-hidden="true">
      <kbd>{modKey}</kbd>
      <kbd>{k}</kbd>
    </span>
  );
}
