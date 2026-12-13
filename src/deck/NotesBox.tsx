"use client";

import { DotsThree, X } from "@phosphor-icons/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { Fact } from "@/content/types";
import { menuGroups, type DeckActions } from "./deckActions";
import type { BeatEntry } from "./deckOrder";

const barButtonClass =
  "relative flex size-8 items-center justify-center rounded-lg text-earth transition-colors duration-150 before:absolute before:-inset-1.5 hover:bg-paper-sunken aria-expanded:bg-paper-sunken";

const focusMoves: Record<string, (current: number, count: number) => number> = {
  ArrowDown: (current, count) => (current + 1) % count,
  ArrowUp: (current, count) => (current - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

function moveMenuFocus(event: KeyboardEvent<HTMLDivElement>) {
  const move = focusMoves[event.key];
  if (!move) return;
  event.preventDefault();
  const items = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=menuitem]")];
  const current = items.indexOf(document.activeElement as HTMLButtonElement);
  items[move(current, items.length)]?.focus();
}

function DeckMenu({ actions, onClose }: { actions: DeckActions; onClose: () => void }) {
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    menu.current?.querySelector<HTMLButtonElement>("[role=menuitem]")?.focus();
  }, []);

  return (
    <div
      ref={menu}
      id="deck-menu"
      role="menu"
      aria-label="All options and keys"
      onKeyDown={moveMenuFocus}
      className="absolute bottom-[calc(100%+8px)] left-0 flex w-72 flex-col rounded-[14px] bg-paper-raised p-1.5 shadow-float"
    >
      {menuGroups.map((group, groupIndex) => (
        <div key={groupIndex} role="group" className="flex flex-col not-first:mt-1.5 not-first:border-t not-first:border-paper-sunken not-first:pt-1.5">
          {group.map(({ id, label, keyName, staysOpen }) => (
            <button
              key={id}
              type="button"
              role="menuitem"
              onClick={() => {
                actions[id]();
                if (!staysOpen) onClose();
              }}
              className="flex h-9 items-center justify-between gap-3 rounded-lg pr-1.5 pl-2.5 text-left text-sm font-medium transition-colors duration-150 hover:bg-paper-sunken"
            >
              {label}
              <kbd className="min-w-6 rounded-md bg-paper-sunken px-1.5 py-1 text-center font-sans text-xs font-bold">{keyName}</kbd>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <ul className="flex max-h-[30vh] flex-col gap-2 overflow-y-auto border-t border-paper-sunken px-3.5 pt-2.5 pb-3 text-sm leading-normal">
      {facts.map(({ text, source, url }) => (
        <li key={text}>
          {text}{" "}
          {url ? (
            <a href={url} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2">
              {source}
            </a>
          ) : (
            source && <span className="font-semibold">{source}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

type NotesBoxProps = {
  open: boolean;
  menuOpen: boolean;
  factsOpen: boolean;
  entry: BeatEntry;
  actions: DeckActions;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

function scriptLine(entry: BeatEntry) {
  const { beat } = entry;
  if (beat.phrase) return beat.phrase;
  if (beat.visual.kind === "video") return `Nobody speaks. The video plays for ${beat.visual.video.seconds} seconds.`;
  return "Nobody speaks.";
}

export function NotesBox({ open, menuOpen, factsOpen, entry, actions, onToggleMenu, onCloseMenu }: NotesBoxProps) {
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuWasOpen = useRef(false);

  useEffect(() => {
    if (menuWasOpen.current && !menuOpen && open) menuButton.current?.focus();
    menuWasOpen.current = menuOpen;
  }, [menuOpen, open]);

  return (
    <aside
      aria-label="Presenter notes"
      data-interactive
      inert={!open}
      className={`fixed bottom-4 left-4 w-[420px] max-w-[calc(100vw-2rem)] cursor-auto rounded-[14px] bg-paper-raised text-earth-deep shadow-float transition-[opacity,translate,visibility] duration-250 ease-ui select-text ${open ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <div className="flex items-center justify-between gap-2 pt-1.5 pr-1.5 pl-3.5">
        <p className="text-sm font-bold text-clay">{entry.beat.speaker ?? entry.slide.name}</p>
        <div className="flex gap-0.5">
          <button
            ref={menuButton}
            type="button"
            aria-label="All options and keys"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-controls="deck-menu"
            onClick={onToggleMenu}
            className={barButtonClass}
          >
            <DotsThree size={22} weight="bold" aria-hidden />
          </button>
          <button type="button" aria-label="Hide notes (N)" onClick={actions.notes} className={barButtonClass}>
            <X size={18} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
      <p className="max-h-[30vh] overflow-y-auto px-3.5 pt-0.5 pb-3 text-base leading-normal">{scriptLine(entry)}</p>
      {factsOpen && <FactList facts={entry.slide.facts} />}
      {menuOpen && <DeckMenu actions={actions} onClose={onCloseMenu} />}
    </aside>
  );
}
