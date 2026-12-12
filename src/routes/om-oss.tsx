import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/booking/InfoPage";

export const Route = createFileRoute("/om-oss")({
  head: () => ({ meta: [
    { title: "Om oss – Skärpa" },
    { name: "description", content: "Skärpa knivsliperi i Kålltorp drivs av Hannes Alexandersson, som slipar varje kniv för hand." },
    { property: "og:title", content: "Om oss – Skärpa" },
    { property: "og:description", content: "Skärpa knivsliperi i Kålltorp drivs av Hannes Alexandersson, som slipar varje kniv för hand." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <InfoPage title="Om oss">
      <div className="space-y-8 leading-relaxed">
        <section className="space-y-4">
          <p>
            Skärpa knivsliperi är ett lokalt företag i Kålltorp, grundat och drivet av mig, Hannes Alexandersson. Jag har länge haft en passion för knivar, svärd och andra vassa saker.
          </p>
          <p>
            Jag har både köpt och samlat på knivar i många år, och när man samlar på knivar blir det en naturlig del av samlandet att lära sig ta hand om dem. Det var så jag lärde mig att slipa, och 2026 bestämde jag mig för att försöka göra en karriär av min passion.
          </p>
          <p>
            Ni känner säkert till talesättet ”Om man arbetar med det man älskar behöver man inte jobba en enda dag i sitt liv”? Ungefär så tänkte jag när jag startade Skärpa knivsliperi.
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="font-serif text-3xl text-foreground">Hur det går till</h2>
          <p>
            Jag slipar alltid alla knivar för hand. Det ger mig möjlighet att på nära håll se vad varje enskild kniv behöver. Jag har många olika slipstenar, från riktigt grova (under 300 i kornstorlek) till superfina (över 18 000).
          </p>
          <p>
            Beroende på stål och knivtyp väljer jag rätt sten, och jag avslutar alltid slipningen med ett skärpstål (”honing rod”) som riktar upp de mikroskopiska ”tänderna” på eggen så att de ligger i linje.
          </p>
          <p>
            Just nu har jag inte tillgång till någon bandslip och kan därför inte erbjuda bandslipning eller rostbehandling. När jag har skaffat en ny bandslipmaskin kommer jag att lägga till en sektion på hemsidan under ”Restaurering”. Med en bandslip kommer jag att kunna erbjuda tjänster som rostbehandling, maskinell slipning och framför allt återställning av avbrutna spetsar.
          </p>
        </section>
      </div>
    </InfoPage>
  ),
});
