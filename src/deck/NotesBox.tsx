"use client";

import { Check, DotsThree, X } from "@phosphor-icons/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { Fact } from "@/content/types";
import {
  menuGroupsFor,
  type DeckActionId,
  type DeckActions,
  type MenuItem,
} from "./deckActions";
import type { BeatEntry } from "./deckOrder";

/** The menu rows that are switches, and whether each one is on. */
export type DeckSwitches = Partial<Record<DeckActionId, boolean>>;

const barButtonClass =
  "relative flex size-8 items-center justify-center rounded-lg text-navy transition-colors duration-150 before:absolute before:-inset-1.5 hover:bg-cream-sunken aria-expanded:bg-cream-sunken";

const MENU_ROW_SELECTOR = "[role^=menuitem]";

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
  const items = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
      MENU_ROW_SELECTOR,
    ),
  ];
  const current = items.indexOf(document.activeElement as HTMLButtonElement);
  items[move(current, items.length)]?.focus();
}

function MenuRow({
  item,
  isOn,
  onSelect,
}: {
  item: MenuItem;
  isOn: boolean | undefined;
  onSelect: () => void;
}) {
  const isSwitch = isOn !== undefined;
  return (
    <button
      type="button"
      role={isSwitch ? "menuitemcheckbox" : "menuitem"}
      aria-checked={isSwitch ? isOn : undefined}
      onClick={onSelect}
      className="flex min-h-9 items-center gap-2 rounded-lg py-1.5 pr-1.5 pl-2 text-left text-sm font-medium transition-colors duration-150 hover:bg-cream-sunken"
    >
      <Check
        size={16}
        weight="bold"
        aria-hidden
        className={`shrink-0 ${isOn ? "" : "invisible"}`}
      />
      <span className="grow">{item.label}</span>
      {item.keyName && (
        <kbd className="min-w-6 rounded-md bg-cream-sunken px-1.5 py-1 text-center font-sans text-xs font-bold">
          {item.keyName}
        </kbd>
      )}
    </button>
  );
}

type DeckMenuProps = {
  actions: DeckActions;
  switches: DeckSwitches;
  reviewing: boolean;
  onClose: () => void;
};

function DeckMenu({ actions, switches, reviewing, onClose }: DeckMenuProps) {
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    menu.current?.querySelector<HTMLButtonElement>(MENU_ROW_SELECTOR)?.focus();
  }, []);

  return (
    <div className="absolute bottom-[calc(100%+8px)] left-0 w-80 rounded-[14px] bg-cream-raised p-1.5 shadow-float">
      <div
        ref={menu}
        id="deck-menu"
        role="menu"
        aria-label="All options and keys"
        onKeyDown={moveMenuFocus}
        className="flex flex-col"
      >
        {menuGroupsFor(reviewing).map((group, groupIndex) => (
          <div
            key={groupIndex}
            role="group"
            className="flex flex-col not-first:mt-1.5 not-first:border-t not-first:border-cream-sunken not-first:pt-1.5"
          >
            {group.map((item) => (
              <MenuRow
                key={item.id}
                item={item}
                isOn={switches[item.id]}
                onSelect={() => {
                  actions[item.id]();
                  if (!item.staysOpen) onClose();
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <ul className="flex max-h-[30vh] flex-col gap-2 overflow-y-auto border-t border-cream-sunken px-3.5 pt-2.5 pb-3 text-sm leading-normal">
      {facts.map(({ text, source, url }) => (
        <li key={text}>
          {text}{" "}
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline underline-offset-2"
            >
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
  switches: DeckSwitches;
  actions: DeckActions;
  /** True on a review link, where the menu has the feedback rows. */
  reviewing: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

function scriptLine({ beat, slide }: BeatEntry) {
  if (beat.phrase) return beat.phrase;
  if (slide.visual.kind === "video")
    return `Nobody speaks. The video plays for ${slide.visual.video.seconds} seconds.`;
  return "Nobody speaks.";
}

export function NotesBox({
  open,
  menuOpen,
  factsOpen,
  entry,
  switches,
  actions,
  reviewing,
  onToggleMenu,
  onCloseMenu,
}: NotesBoxProps) {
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
      className={`fixed bottom-4 left-4 w-[420px] max-w-[calc(100vw-2rem)] cursor-auto rounded-[14px] bg-cream-raised text-navy shadow-float transition-[opacity,translate,visibility] duration-250 ease-ui select-text ${open ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <div className="flex items-center justify-between gap-2 pt-1.5 pr-1.5 pl-3.5">
        <p className="text-sm font-bold">
          {entry.slide.speaker ?? entry.slide.name}
        </p>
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
          <button
            type="button"
            aria-label="Hide notes (N)"
            onClick={actions.notes}
            className={barButtonClass}
          >
            <X size={18} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
      <p className="max-h-[30vh] overflow-y-auto px-3.5 pt-0.5 pb-3 text-base leading-normal">
        {scriptLine(entry)}
      </p>
      {factsOpen && <FactList facts={entry.slide.facts} />}
      {menuOpen && (
        <DeckMenu
          actions={actions}
          switches={switches}
          reviewing={reviewing}
          onClose={onCloseMenu}
        />
      )}
    </aside>
  );
}
