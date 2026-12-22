import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { profile, sections } from "../data/profile";
import { useTheme } from "../theme";
import { copyText } from "../utils/clipboard";

function buildCommands({ navigate, toggleTheme, theme, notify }) {
  const goSection = (id) => navigate(`/#${id}`);
  return [
    ...sections.map((s) => ({
      group: "Navigate",
      label: s.id === "intro" ? "Home" : `Go to ${s.label}`,
      hint: `#${s.id}`,
      run: () => goSection(s.id),
    })),
    { group: "Navigate", label: "All projects", hint: "/projects", run: () => navigate("/projects") },
    {
      group: "Actions",
      label: "Copy email address",
      hint: profile.email,
      keepOpen: true,
      run: async () => notify((await copyText(profile.email)) ? "Email copied" : "Couldn't copy"),
    },
    { group: "Actions", label: "Send me an email", hint: "mailto", run: () => (window.location.href = `mailto:${profile.email}`) },
    {
      group: "Actions",
      label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
      hint: "theme",
      run: toggleTheme,
    },
    ...profile.socials.map((s) => ({
      group: "Links",
      label: `Open ${s.label}`,
      hint: "↗",
      run: () => window.open(s.url, "_blank", "noopener,noreferrer"),
    })),
  ];
}

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  const commands = useMemo(
    () => buildCommands({ navigate, toggleTheme, theme, notify: setToast }),
    [navigate, toggleTheme, theme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Reset on open, return focus on close.
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQuery("");
      setIndex(0);
      setToast("");
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1600);
    return () => window.clearTimeout(id);
  }, [toast]);

  if (!open) return null;

  const run = (cmd) => {
    if (!cmd) return;
    cmd.run();
    if (!cmd.keepOpen) onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = null;

  return createPortal(
    <div className="cmdk-overlay" onMouseDown={onClose}>
      <div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="cmdk-input-row">
          <span className="cmdk-prompt" aria-hidden="true">›</span>
          <input
            ref={inputRef}
            className="cmdk-input"
            placeholder="Type a command or search…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[index] ? `cmdk-item-${index}` : undefined}
          />
          <kbd className="cmdk-esc">esc</kbd>
        </div>

        <ul className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="cmdk-empty">No results for “{query}”</li>}
          {results.map((cmd, i) => {
            const header = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <li key={`${cmd.group}-${cmd.label}`} role="presentation">
                {header && <div className="cmdk-group">{header}</div>}
                <div
                  id={`cmdk-item-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === index}
                  className={`cmdk-item ${i === index ? "is-active" : ""}`}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(cmd)}
                >
                  <span>{cmd.label}</span>
                  <span className="cmdk-hint">{cmd.hint}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="cmdk-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span className="cmdk-toast" role="status">{toast}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
