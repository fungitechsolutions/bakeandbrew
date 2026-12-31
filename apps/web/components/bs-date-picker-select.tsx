"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { SelectProps } from "bikram-sambat-react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The BS calendar's month and year menus: a short scrolling list instead of
 * the browser's own, which runs the height of the screen for 120 years. Years
 * can be typed to narrow them down.
 */
export function BsCalendarSelect({
  kind,
  value,
  options,
  onChange,
  className,
  "aria-label": label,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusRef = useRef<HTMLInputElement & HTMLUListElement>(null);
  const listId = useId();
  const searchable = kind === "year";

  const shown = options.filter(
    (o) => !o.disabled && o.label.includes(query.trim()),
  );
  const current = options.find((o) => o.value === value);
  const optionId = (v: number) => `${listId}-${v}`;

  useEffect(() => {
    if (!open) return;
    focusRef.current?.focus({ preventScroll: true });
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the active option in view, scrolling the list and not the page.
  useEffect(() => {
    if (!open) return;
    const option = document.getElementById(`${listId}-${active}`);
    const list = option?.parentElement;
    if (!option || !list) return;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = top - (list.clientHeight - option.offsetHeight) / 2;
    }
  }, [open, active, query, listId]);

  function show() {
    setQuery("");
    setActive(value);
    setOpen(true);
  }

  function close() {
    // Before the list goes, so focus never leaves the calendar: the date
    // picker would close.
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  function pick(next: number) {
    close();
    onChange(next);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    const index = shown.findIndex((o) => o.value === active);
    const move = (to: number) => {
      const next = shown[Math.max(0, Math.min(shown.length - 1, to))];
      if (next) setActive(next.value);
    };
    if (e.key === "ArrowDown") move(index + 1);
    else if (e.key === "ArrowUp") move(index - 1);
    else if (e.key === "PageDown") move(index + 6);
    else if (e.key === "PageUp") move(index - 6);
    else if (e.key === "Enter") {
      if (index >= 0) pick(active);
    } else if (e.key === "Escape") close();
    else if (e.key === "Tab") {
      setOpen(false);
      return;
    } else return;
    // Not for the date picker, a dialog around it, or the form.
    e.preventDefault();
    e.stopPropagation();
  }

  const listProps = {
    "aria-activedescendant": shown.some((o) => o.value === active)
      ? optionId(active)
      : undefined,
    onKeyDown: handleKeyDown,
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current?.label ?? value}`}
        onClick={() => (open ? close() : show())}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          e.stopPropagation();
          show();
        }}
        className={cn(
          className,
          "inline-flex cursor-pointer items-center gap-1 bg-none pr-1.5",
        )}
      >
        {current?.label ?? value}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3.5 opacity-50 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
          strokeWidth={2}
        />
      </button>

      {open ? (
        <div className="absolute top-full left-1/2 z-10 mt-1 w-32 -translate-x-1/2 border border-(--nc-border) bg-white font-sans text-sm text-(--brand-ink) shadow-[0_12px_30px_-10px_rgb(26_26_26/0.35)]">
          {searchable ? (
            <input
              {...listProps}
              ref={focusRef}
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-label={`Search ${label.toLowerCase()}`}
              inputMode="numeric"
              autoComplete="off"
              placeholder="Search"
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setQuery(next);
                const matches = options.filter(
                  (o) => !o.disabled && o.label.includes(next.trim()),
                );
                if (!matches.some((o) => o.value === active) && matches[0]) {
                  setActive(matches[0].value);
                }
              }}
              // 16px, or iPhones zoom in on it.
              className="w-full border-b border-(--nc-border) bg-transparent px-3 py-2 text-base outline-none placeholder:text-(--nc-muted-foreground) focus:border-(--brand-green)"
            />
          ) : null}
          <ul
            {...(searchable
              ? {}
              : { ...listProps, ref: focusRef, tabIndex: -1 })}
            id={listId}
            role="listbox"
            aria-label={label}
            className="relative max-h-56 overflow-y-auto overscroll-contain py-1 outline-none"
          >
            {shown.map((o) => (
              <li
                key={o.value}
                id={optionId(o.value)}
                role="option"
                aria-selected={o.value === value}
                // Keeps focus where it is until the choice is made.
                onMouseDown={(e) => e.preventDefault()}
                onMouseMove={() => setActive(o.value)}
                onClick={() => pick(o.value)}
                className={cn(
                  "flex cursor-pointer items-center justify-between px-3 py-1.5 tabular-nums",
                  o.value === active && "bg-(--brand-green) text-white",
                  o.value === value && "font-semibold",
                )}
              >
                {o.label}
                {o.value === value ? (
                  <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                ) : null}
              </li>
            ))}
          </ul>
          {shown.length === 0 ? (
            <p role="status" className="px-3 pb-3 text-(--nc-muted-foreground)">
              No match
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
