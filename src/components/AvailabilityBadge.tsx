import type { SpeciesAvailability } from "@/server/catalog-mapping";

import { formatEcuadorDate } from "@/lib/format";
import { grams } from "@/domain/weight";
import { formatKilograms } from "@/domain/weight";

// Text is always present: the badge never relies on color alone.
const BADGE_STYLES: Record<SpeciesAvailability["state"], string> = {
  AVAILABLE:
    "border-[var(--kelp-border)] bg-[var(--kelp-soft)] text-[var(--kelp-text)]",
  SOLD_OUT:
    "border-[var(--vermilion-border)] bg-[var(--vermilion-soft)] text-[var(--vermilion-text)]",
  OUT_OF_SEASON:
    "border-[var(--saffron-border)] bg-[var(--saffron-soft)] text-[var(--saffron-text)]",
};

/**
 * Availability text for one species. State and (when known) the next season
 * start are always written out, never conveyed by color only.
 */
export default function AvailabilityBadge({
  availability,
}: {
  availability: SpeciesAvailability;
}) {
  let text: string;
  switch (availability.state) {
    case "AVAILABLE":
      text = `Disponible: ${formatKilograms(grams(availability.availableGrams))}`;
      break;
    case "SOLD_OUT":
      text = "Agotado";
      break;
    case "OUT_OF_SEASON":
      text =
        availability.nextSeasonStart !== null
          ? `Fuera de temporada · Vuelve el ${formatEcuadorDate(availability.nextSeasonStart)}`
          : "Fuera de temporada";
      break;
  }
  return (
    <p
      className={`inline-block w-fit rounded-sm border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${BADGE_STYLES[availability.state]}`}
    >
      {text}
    </p>
  );
}
