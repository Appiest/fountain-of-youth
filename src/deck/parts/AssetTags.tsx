import { ArrowsClockwise, ImageBroken } from "@phosphor-icons/react";
import type { Asset } from "@/content/types";

type WaitingGroup = { lead: Asset; others: number };

function isWaiting(asset: Asset) {
  return asset.src === null || Boolean(asset.standIn);
}

/** One tag for each sender, so a slide that waits for three files from one person does not hide its own content. */
function groupBySender(assets: Asset[]): WaitingGroup[] {
  const groups = new Map<string, Set<string>>();
  const leads = new Map<string, Asset>();
  for (const asset of assets.filter(isWaiting)) {
    const sender = `${asset.from}:${Boolean(asset.standIn)}`;
    if (!leads.has(sender)) leads.set(sender, asset);
    groups.set(sender, (groups.get(sender) ?? new Set()).add(asset.needs));
  }
  return [...leads].map(([sender, lead]) => ({ lead, others: (groups.get(sender)?.size ?? 1) - 1 }));
}

function senderLine({ lead, others }: WaitingGroup) {
  const more = others > 0 ? ` and ${others} more` : "";
  if (lead.standIn) return `Stand-in${more} until ${lead.from} sends the final file`;
  return others > 0 ? `${more.trim()} from ${lead.from}` : `From ${lead.from}`;
}

function AssetTag({ group }: { group: WaitingGroup }) {
  const Icon = group.lead.standIn ? ArrowsClockwise : ImageBroken;
  return (
    <li className="flex items-center gap-4 rounded-2xl bg-cream-raised py-4 pr-7 pl-5 text-navy shadow-lift">
      <Icon size={40} weight="bold" aria-hidden className="shrink-0" />
      <p className="text-caption font-semibold">
        {group.lead.needs}
        <span className="block text-fineprint font-normal">{senderLine(group)}</span>
      </p>
    </li>
  );
}

export function AssetTags({ assets }: { assets: Asset[] }) {
  const waiting = groupBySender(assets);
  if (waiting.length === 0) return null;
  return (
    <ul aria-label="Files this slide still needs" className="absolute top-8 right-8 z-20 flex flex-col items-end gap-3">
      {waiting.map((group) => (
        <AssetTag key={group.lead.needs} group={group} />
      ))}
    </ul>
  );
}
