"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

export type Command = {
  id: string;
  label: string;
  shortcut?: string;
  run: () => void;
};

export function CommandPalette({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  const current = Math.min(active, Math.max(filtered.length - 1, 0));

  function run(command: Command) {
    onClose();
    command.run();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = filtered[current];
      if (command) run(command);
    }
  }

  return (
    <div className="pg-palette-backdrop" onMouseDown={onClose}>
      <div
        className="pg-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="pg-palette-input"
          placeholder="Type a command…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-controls="pg-command-list"
          aria-activedescendant={filtered[current] ? `pg-cmd-${filtered[current].id}` : undefined}
        />
        {filtered.length > 0 ? (
          <ul className="pg-palette-list" id="pg-command-list" role="listbox">
            {filtered.map((command, i) => (
              <li
                key={command.id}
                id={`pg-cmd-${command.id}`}
                role="option"
                aria-selected={i === current}
                onMouseEnter={() => setActive(i)}
                onClick={() => run(command)}
              >
                <span>{command.label}</span>
                {command.shortcut && <kbd>{command.shortcut}</kbd>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="pg-palette-empty">No matching results</p>
        )}
      </div>
    </div>
  );
}
