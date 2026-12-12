import { createFileRoute, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { InfoPage } from "@/components/booking/InfoPage";
import { getPickupAvailability } from "@/lib/availability.functions";
import { DEFAULT_PRICING, formatKr, priceListRows } from "@/lib/pricing";

const availabilityQuery = queryOptions({ queryKey: ["pickup-availability"], queryFn: () => getPickupAvailability() });

export const Route = createFileRoute("/priser")({
  head: () => ({ meta: [
    { title: "Priser – Skärpa" },
    { name: "description", content: "Prislista för Skärpas knivslipning. Moms, upphämtning och leverans ingår alltid i priset." },
    { property: "og:title", content: "Priser – Skärpa" },
    { property: "og:description", content: "Prislista för Skärpas knivslipning. Moms, upphämtning och leverans ingår alltid i priset." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(availabilityQuery),
  component: PricesPage,
  errorComponent: PricesError,
  notFoundComponent: () => <InfoPage title="Priser"><p>Prislistan kunde inte hittas.</p></InfoPage>,
});

function PricesError() {
  const router = useRouter();
  return (
    <InfoPage title="Priser">
      <p role="alert">Prislistan kunde inte laddas just nu.</p>
      <button type="button" onClick={() => router.invalidate()} className="mt-3 text-accent underline underline-offset-4">Försök igen</button>
    </InfoPage>
  );
}

const formatDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("sv-SE", { day: "numeric", month: "long", timeZone: "UTC" });

function PricesPage() {
  const { data } = useSuspenseQuery(availabilityQuery);
  const pricing = data.pricing ?? DEFAULT_PRICING;
  const rows = priceListRows(pricing);
  const campaign = pricing.campaign;
  return (
    <InfoPage title="Priser">
      <div className="space-y-6">
        <p>Ju fler knivar du lämnar in, desto lägre blir priset per kniv.</p>
        <ul className="glass divide-y divide-line overflow-hidden rounded-[24px] border border-line">
          {rows.map((row) => (
            <li key={row.label} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <span className="font-serif text-xl text-foreground">{row.label}</span>
              <span className="text-right">
                <span className="text-lg font-semibold text-accent">{row.totalOre === null ? `${formatKr(row.perKnifeOre)}/kniv` : formatKr(row.totalOre)}</span>
                {row.totalOre !== null && row.totalOre !== row.perKnifeOre && (
                  <span className="ml-2 text-sm">({formatKr(row.perKnifeOre)}/kniv)</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        {campaign && (
          <p className="rounded-2xl border border-accent p-4 text-foreground">
            <strong className="text-accent">{campaign.name}:</strong> första kniven kostar {formatKr(campaign.firstKnifePriceOre)}
            {campaign.startsOn && ` från ${formatDate(campaign.startsOn)}`}
            {campaign.endsOn && ` till och med ${formatDate(campaign.endsOn)}`}. Övriga knivar följer prislistan ovan.
          </p>
        )}
        <ul className="list-disc space-y-1 pl-5">
          <li>Alla priser är inklusive moms.</li>
          <li>Upphämtning och leverans ingår i priset.</li>
        </ul>
      </div>
    </InfoPage>
  );
}
